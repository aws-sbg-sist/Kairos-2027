import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, createRateLimitResponse, enforceDistributedRateLimit } from '@/lib/ratelimit';
import { safeParseJson } from '@/lib/http';
import { syncRegistrationToGoogleSheets } from '@/lib/google_sheets';
import { getIndividualRegistrationStatus } from '@/lib/config';
import { sendTransactionalEmail, buildRegistrationConfirmationEmail } from '@/lib/email';
import {
  createRegistrationSessionToken,
  getRegistrationSession,
  getWhatsappGroupInviteUrl,
  REGISTRATION_COOKIE_NAME,
} from '@/lib/registration_session';

export const dynamic = 'force-dynamic';

const MEETUP_URL_OR_HANDLE_REGEX =
  /^(https?:\/\/(www\.)?meetup\.com\/[^\s]+|@?[a-zA-Z0-9._-]{3,50})$/i;
const AWS_BUILDER_REGEX =
  /^(https?:\/\/(www\.)?(community\.aws|builder\.aws\.com)\/[^\s]+|[^\s@]+@[^\s@]+\.[^\s@]+|@?[a-zA-Z0-9._-]{3,60})$/i;

export async function POST(req: NextRequest) {
  const rateLimitResult = checkRateLimit(req, {
    limit: 15,
    windowMs: 60_000,
    identifier: 'register_step2',
  });
  if (!rateLimitResult.allowed) {
    return createRateLimitResponse(rateLimitResult.resetAt, rateLimitResult.limit);
  }
  const distLimit = await enforceDistributedRateLimit(req, 'register_step2', 15, 60_000);
  if (!distLimit.allowed) {
    return createRateLimitResponse(distLimit.resetAt, distLimit.limit);
  }

  // Enforce Midnight Registration Gate
  const regWindow = getIndividualRegistrationStatus();
  const flags = await db.getFeatureFlags();
  if (!regWindow.isOpen) {
    return NextResponse.json(
      {
        success: false,
        error: 'Individual interest registrations open tonight at 12:00 AM IST.',
        code: 'REGISTRATIONS_LOCKED',
        opensAt: regWindow.opensAt,
      },
      { status: 403 }
    );
  }
  if (flags.registrationDeadline) {
    const deadline = new Date(flags.registrationDeadline).getTime();
    if (!isNaN(deadline) && Date.now() > deadline) {
      return NextResponse.json(
        {
          success: false,
          error: 'The registration deadline has passed. Registrations are closed.',
          code: 'REGISTRATION_DEADLINE_EXCEEDED',
        },
        { status: 403 }
      );
    }
  }

  // Verify signed Step 1 session cookie
  const session = await getRegistrationSession();
  if (!session || !session.email || !session.registrationId) {
    return NextResponse.json(
      {
        success: false,
        error: 'Please complete Step 1 (Individual Details) before proceeding to verification.',
        code: 'STEP1_SESSION_REQUIRED',
      },
      { status: 401 }
    );
  }

  const parsed = await safeParseJson(req);
  if (!parsed.ok) return parsed.response;

  try {
    const body = parsed.data || {};
    const meetupProfile =
      typeof body.meetupProfile === 'string'
        ? body.meetupProfile.trim()
        : typeof body.meetupProfileUrl === 'string'
        ? body.meetupProfileUrl.trim()
        : '';
    const awsBuilderId =
      typeof body.awsBuilderId === 'string'
        ? body.awsBuilderId.trim()
        : typeof body.awsBuilderCenterUrl === 'string'
        ? body.awsBuilderCenterUrl.trim()
        : '';
    const meetupClicked = Boolean(body.meetupClicked);
    const awsBuilderClicked = Boolean(body.awsBuilderClicked);
    const confirmedMeetup = Boolean(body.confirmedMeetup);
    const confirmedAwsBuilder = Boolean(body.confirmedAwsBuilder);

    if (!meetupClicked || !awsBuilderClicked) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please open and complete both the Meetup.com registration link and the AWS Builder ID link before continuing.',
        },
        { status: 400 }
      );
    }

    if (!confirmedMeetup || !confirmedAwsBuilder) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please check both confirmation boxes verifying you have registered on Meetup and created your AWS Builder ID.',
        },
        { status: 400 }
      );
    }

    if (!meetupProfile || meetupProfile.length > 300 || !MEETUP_URL_OR_HANDLE_REGEX.test(meetupProfile)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please enter a valid Meetup.com profile URL (e.g., https://www.meetup.com/members/12345678/) or Meetup username.',
        },
        { status: 400 }
      );
    }

    if (!awsBuilderId || awsBuilderId.length > 300 || !AWS_BUILDER_REGEX.test(awsBuilderId)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please enter your AWS Builder ID email address, @handle, or community.aws profile link.',
        },
        { status: 400 }
      );
    }

    const existing = await db.getStudentWaitlist(session.email);
    const registrationId = existing?.id || session.registrationId;

    // Sync Step 2 completion to the SAME Google Drive folder & update Master Sheet row
    let resolvedFolderId = existing?.driveFolderId;
    let resolvedFolderUrl = existing?.driveFolderUrl;

    try {
      const driveRes = await syncRegistrationToGoogleSheets({
        action: 'step2_complete_folder',
        registrationId,
        fullName: existing?.fullName || session.fullName,
        email: session.email,
        phone: existing?.phone || '',
        institution: existing?.institution || '',
        yearOfStudy: existing?.yearOfStudy || '',
        department: existing?.departmentAndCourse || existing?.department || '',
        departmentAndCourse: existing?.departmentAndCourse || existing?.department || '',
        previousHackathonExperience: existing?.previousHackathonExperience,
        meetupProfileUrl: meetupProfile,
        meetupVerified: true,
        awsBuilderCenterUrl: awsBuilderId,
        awsBuilderId,
        step2Completed: true,
        driveFolderId: resolvedFolderId,
        status: 'VERIFIED',
      });
      if (driveRes.folderId) resolvedFolderId = driveRes.folderId;
      if (driveRes.folderUrl) resolvedFolderUrl = driveRes.folderUrl;
    } catch (driveErr) {
      console.warn('[Google Drive Step 2 Sync Warning]:', driveErr);
    }

    const updateRes = await db.completeWaitlistStep2(session.email, {
      meetupProfileUrl: meetupProfile,
      awsBuilderId,
      driveFolderId: resolvedFolderId,
      driveFolderUrl: resolvedFolderUrl,
    });

    if (!updateRes.success) {
      return NextResponse.json(
        { success: false, error: updateRes.error || 'Could not finalize Step 2 verification.' },
        { status: 500 }
      );
    }

    // Dispatch transactional email confirmation (no WhatsApp link in email — Step 3 only)
    try {
      sendTransactionalEmail(
        buildRegistrationConfirmationEmail({
          to: session.email,
          fullName: existing?.fullName || session.fullName,
          registrationId,
          institution: existing?.institution,
          departmentAndCourse: existing?.departmentAndCourse || existing?.department,
          meetupProfileUrl: meetupProfile,
          awsBuilderId,
        })
      ).catch((err) => console.warn('[Step 2 Confirmation Email Warning]:', err));
    } catch (emailErr) {
      console.warn('[Step 2 Confirmation Email Warning]:', emailErr);
    }

    const upgradedToken = createRegistrationSessionToken({
      registrationId,
      email: session.email,
      fullName: existing?.fullName || session.fullName,
      step2Completed: true,
    });

    const response = NextResponse.json(
      {
        success: true,
        nextStep: 3,
        registrationId,
        fullName: existing?.fullName || session.fullName,
        email: session.email,
        whatsappUrl: getWhatsappGroupInviteUrl(),
        message: 'Meetup & AWS Builder ID confirmed! You can now join the official KAIROS 2027 WhatsApp group.',
      },
      { status: 200 }
    );

    response.cookies.set({
      name: REGISTRATION_COOKIE_NAME,
      value: upgradedToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (err: any) {
    console.error('[API Register Complete Error]:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to complete Step 2 verification.' },
      { status: 500 }
    );
  }
}
