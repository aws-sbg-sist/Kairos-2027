import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, createRateLimitResponse, enforceDistributedRateLimit, extractClientIp } from '@/lib/ratelimit';
import { safeParseJson } from '@/lib/http';
import { syncRegistrationToGoogleSheets } from '@/lib/google_sheets';
import { getIndividualRegistrationStatus } from '@/lib/config';
import {
  createRegistrationSessionToken,
  getRegistrationSession,
  getWhatsappGroupInviteUrl,
  REGISTRATION_COOKIE_NAME,
} from '@/lib/registration_session';

export const dynamic = 'force-dynamic';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setRegistrationCookie(
  res: NextResponse,
  payload: {
    registrationId: string;
    email: string;
    fullName: string;
    step2Completed: boolean;
  }
) {
  const token = createRegistrationSessionToken(payload);
  res.cookies.set({
    name: REGISTRATION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });
}

export async function GET() {
  const session = await getRegistrationSession();
  if (!session) {
    return NextResponse.json({
      success: true,
      authenticated: false,
      step: 1,
    });
  }

  const record = await db.getStudentWaitlist(session.email);
  if (!record) {
    return NextResponse.json({
      success: true,
      authenticated: false,
      step: 1,
    });
  }

  const isCompleted = Boolean(
    record.step2Completed || record.teamStatus === 'STEP2_VERIFIED' || session.step2Completed
  );
  if (isCompleted) {
    const res = NextResponse.json({
      success: true,
      authenticated: true,
      step: 3,
      registrationId: record.id,
      fullName: record.fullName,
      email: record.email,
      institution: record.institution,
      departmentAndCourse: record.departmentAndCourse || record.department,
      yearOfStudy: record.yearOfStudy,
      previousHackathonExperience: record.previousHackathonExperience,
      whatsappUrl: getWhatsappGroupInviteUrl(),
    });
    if (!session.step2Completed) {
      setRegistrationCookie(res, {
        registrationId: record.id,
        email: record.email,
        fullName: record.fullName,
        step2Completed: true,
      });
    }
    return res;
  }

  return NextResponse.json({
    success: true,
    authenticated: true,
    step: 2,
    registrationId: record.id,
    fullName: record.fullName,
    email: record.email,
    institution: record.institution,
    departmentAndCourse: record.departmentAndCourse || record.department,
    yearOfStudy: record.yearOfStudy,
    previousHackathonExperience: record.previousHackathonExperience,
  });
}

export async function POST(req: NextRequest) {
  // Rate limit: 15 Step-1 submissions per minute per IP
  const rateLimitResult = checkRateLimit(req, { limit: 15, windowMs: 60_000, identifier: 'register_step1' });
  if (!rateLimitResult.allowed) {
    return createRateLimitResponse(rateLimitResult.resetAt, rateLimitResult.limit);
  }
  const distLimit = await enforceDistributedRateLimit(req, 'register_step1', 15, 60_000);
  if (!distLimit.allowed) {
    return createRateLimitResponse(distLimit.resetAt, distLimit.limit);
  }

  // 1. Enforce Midnight Registration Gate & Deadline
  const regWindow = getIndividualRegistrationStatus();
  const flags = await db.getFeatureFlags();
  if (!regWindow.isOpen) {
    return NextResponse.json(
      {
        success: false,
        error: 'Interest submissions open tonight at 12:00 AM IST.',
        code: 'REGISTRATIONS_LOCKED',
        opensAt: regWindow.opensAt,
        remainingMs: regWindow.remainingMs,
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
          error: 'This onboarding window has closed.',
          code: 'REGISTRATION_DEADLINE_EXCEEDED',
        },
        { status: 403 }
      );
    }
  }

  const parsed = await safeParseJson(req);
  if (!parsed.ok) return parsed.response;

  try {
    const body = parsed.data || {};
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const yearOfStudy = typeof body.yearOfStudy === 'string' ? body.yearOfStudy.trim() : '';
    const institution =
      (typeof body.institution === 'string' && body.institution.trim()) ||
      (typeof body.college === 'string' && body.college.trim()) ||
      (typeof body.collegeName === 'string' && body.collegeName.trim()) ||
      '';
    const departmentAndCourse =
      (typeof body.departmentAndCourse === 'string' && body.departmentAndCourse.trim()) ||
      (typeof body.department === 'string' && body.department.trim()) ||
      '';
    const rawExperience = body.previousHackathonExperience ?? body.experienceLevel;
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : String(body.phone || '').trim();

    // Validate mandatory 7 individual interest fields
    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your full name.' },
        { status: 400 }
      );
    }
    if (!yearOfStudy) {
      return NextResponse.json(
        { success: false, error: 'Please select your current year of study.' },
        { status: 400 }
      );
    }
    if (!institution || institution.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your college / institution name.' },
        { status: 400 }
      );
    }
    if (!departmentAndCourse || departmentAndCourse.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter your department and course (e.g., B.E. CSE).' },
        { status: 400 }
      );
    }

    let previousHackathonExperience: 'Yes' | 'No' | null = null;
    if (typeof rawExperience === 'boolean') {
      previousHackathonExperience = rawExperience ? 'Yes' : 'No';
    } else if (typeof rawExperience === 'string') {
      const lower = rawExperience.trim().toLowerCase();
      if (lower === 'yes' || lower === 'true') previousHackathonExperience = 'Yes';
      else if (lower === 'no' || lower === 'false') previousHackathonExperience = 'No';
    }
    if (!previousHackathonExperience) {
      return NextResponse.json(
        { success: false, error: 'Please select Yes or No for previous hackathon experience.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const digitsCount = phone.replace(/\D/g, '').length;
    if (!phone || digitsCount < 7 || phone.length > 30) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid phone / WhatsApp number.' },
        { status: 400 }
      );
    }

    if (
      fullName.length > 150 ||
      email.length > 254 ||
      institution.length > 200 ||
      departmentAndCourse.length > 150 ||
      yearOfStudy.length > 60
    ) {
      return NextResponse.json(
        { success: false, error: 'One or more fields exceed the maximum allowed length.' },
        { status: 400 }
      );
    }

    const ip = extractClientIp(req);
    const userAgent = req.headers.get('user-agent') || 'Unknown';

    // Check existing entry by email
    const existing = await db.getStudentWaitlist(email);
    if (existing) {
      const currentSession = await getRegistrationSession();
      const ownsIncompleteSession = Boolean(
        currentSession &&
        currentSession.email === email &&
        !existing.step2Completed &&
        existing.teamStatus !== 'STEP2_VERIFIED'
      );

      // Reject unauthenticated collisions uniformly to prevent Stage-1/Stage-2 enumeration and unauth overwrites
      if (!ownsIncompleteSession) {
        return NextResponse.json(
          {
            success: false,
            error:
              'Interest has already been submitted with this email address. Join the WhatsApp group in Step 3 or email sistawscc@gmail.com for support.',
            code: 'EMAIL_ALREADY_REGISTERED',
          },
          { status: 409 }
        );
      }

      // Authorized same-browser Step 1 session resuming before Step 2: update cleanly
      const updated = await db.updateWaitlistStep1(email, {
        fullName,
        phone,
        institution,
        yearOfStudy,
        department: departmentAndCourse,
        departmentAndCourse,
        previousHackathonExperience,
      });

      const entryId = updated.entry?.id || existing.id;

      // Sync update to Google Drive folder (reusing same Drive folder via ID or email)
      try {
        const driveRes = await syncRegistrationToGoogleSheets({
          action: 'step1_create_folder',
          registrationId: entryId,
          fullName,
          yearOfStudy,
          institution,
          department: departmentAndCourse,
          departmentAndCourse,
          previousHackathonExperience,
          email,
          phone,
          driveFolderId: existing.driveFolderId,
          step2Completed: false,
          status: 'STEP1_DETAILS',
        });
        if (driveRes.folderId || driveRes.folderUrl) {
          await db.updateWaitlistDriveMetadata(email, {
            driveFolderId: driveRes.folderId,
            driveFolderUrl: driveRes.folderUrl,
          });
        }
      } catch (e) {
        console.warn('[Google Drive Step 1 Resume Sync Warning]:', e);
      }

      const res = NextResponse.json(
        {
          success: true,
          resumed: true,
          nextStep: 2,
          registrationId: entryId,
          fullName,
          email,
          message: 'Details updated! Proceed to Step 2 and join the WhatsApp group in Step 3 for further updates and instructions.',
        },
        { status: 200 }
      );
      setRegistrationCookie(res, {
        registrationId: entryId,
        email,
        fullName,
        step2Completed: false,
      });
      return res;
    }

    // Create new Step 1 Individual Interest entry
    const result = await db.addWaitlistEntry({
      fullName,
      email,
      phone,
      institution,
      college: institution,
      department: departmentAndCourse,
      departmentAndCourse,
      yearOfStudy,
      previousHackathonExperience,
      experienceLevel: previousHackathonExperience,
      preferredTrack: 'Individual Interest (Online Round Pending)',
      teamStatus: 'STEP1_DETAILS',
      meetupRsvpVerified: false,
      step2Completed: false,
      status: 'pending',
      ipAddress: ip,
      userAgent,
    });

    if (!result.success || !result.entry) {
      return NextResponse.json(
        {
          success: false,
          error: result.error || 'Failed to record your registration details.',
          code: 'REGISTRATION_FAILED',
        },
        { status: 409 }
      );
    }

    const entryId = result.entry.id;

    // Sync Step 1 submission to its own folder in Google Drive + Master Sheet
    try {
      const driveRes = await syncRegistrationToGoogleSheets({
        action: 'step1_create_folder',
        registrationId: entryId,
        fullName,
        yearOfStudy,
        institution,
        department: departmentAndCourse,
        departmentAndCourse,
        previousHackathonExperience,
        email,
        phone,
        step2Completed: false,
        status: 'STEP1_DETAILS',
      });
      if (driveRes.folderId || driveRes.folderUrl) {
        await db.updateWaitlistDriveMetadata(email, {
          driveFolderId: driveRes.folderId,
          driveFolderUrl: driveRes.folderUrl,
        });
      }
    } catch (driveErr) {
      console.warn('[Google Drive Step 1 Sync Warning]:', driveErr);
    }

    const res = NextResponse.json(
      {
        success: true,
        nextStep: 2,
        registrationId: entryId,
        fullName,
        email,
        message: 'Details saved! Complete Step 2 to unlock the WhatsApp group in Step 3 for further updates and instructions.',
      },
      { status: 201 }
    );

    setRegistrationCookie(res, {
      registrationId: entryId,
      email,
      fullName,
      step2Completed: false,
    });

    return res;
  } catch (err: any) {
    console.error('[API Register Step 1 Error]:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to save your details.' },
      { status: 500 }
    );
  }
}
