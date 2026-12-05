import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { EVENT_CONFIG, getIndividualRegistrationStatus } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const individualRegistration = getIndividualRegistrationStatus();

  try {
    const flags = await db.getFeatureFlags();
    return NextResponse.json({
      success: true,
      flags: {
        ...flags,
        demoSandboxMode: false,
        registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
        announcementBanner: individualRegistration.isOpen
          ? 'INDIVIDUAL REGISTRATIONS OPEN NOW • 48-HOUR AWS CLOUD HACKATHON • SATHYABAMA CHENNAI'
          : EVENT_CONFIG.notificationBar,
        individualRegistrationOpen: individualRegistration.isOpen,
        individualRegistrationOpensAt: individualRegistration.opensAt,
        teamRegistrationsOpen: EVENT_CONFIG.registrationsOpen,
      },
      individualRegistration,
    });
  } catch {
    return NextResponse.json({
      success: true,
      flags: {
        registrationOpen: true,
        prizePoolConfirmed: true,
        demoSandboxMode: false,
        announcementBanner: individualRegistration.isOpen
          ? 'INDIVIDUAL REGISTRATIONS OPEN NOW • 48-HOUR AWS CLOUD HACKATHON • SATHYABAMA CHENNAI'
          : EVENT_CONFIG.notificationBar,
        registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
        leaderboardPublished: true,
        individualRegistrationOpen: individualRegistration.isOpen,
        individualRegistrationOpensAt: individualRegistration.opensAt,
        teamRegistrationsOpen: EVENT_CONFIG.registrationsOpen,
      },
      individualRegistration,
    });
  }
}
