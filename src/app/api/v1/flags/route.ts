import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { EVENT_CONFIG, getIndividualRegistrationStatus } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const individualRegistration = getIndividualRegistrationStatus();

  try {
    const flags = await db.getFeatureFlags();
    return NextResponse.json(
      {
        success: true,
        flags: {
          ...flags,
          demoSandboxMode: false,
          registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
          announcementBanner: individualRegistration.isOpen
            ? EVENT_CONFIG.notificationBar
            : 'INTEREST SUBMISSIONS OPEN TONIGHT AT 12:00 AM IST • KAIROS 2027 CHENNAI',
          individualRegistrationOpen: individualRegistration.isOpen,
          individualRegistrationOpensAt: individualRegistration.opensAt,
          teamRegistrationsOpen: EVENT_CONFIG.registrationsOpen,
        },
        individualRegistration,
      },
      { headers: { 'Cache-Control': 'public, max-age=15, s-maxage=30, stale-while-revalidate=60' } }
    );
  } catch {
    return NextResponse.json(
      {
        success: true,
        flags: {
          registrationOpen: individualRegistration.isOpen,
          prizePoolConfirmed: true,
          demoSandboxMode: false,
          announcementBanner: individualRegistration.isOpen
            ? EVENT_CONFIG.notificationBar
            : 'INTEREST SUBMISSIONS OPEN TONIGHT AT 12:00 AM IST • KAIROS 2027 CHENNAI',
          registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
          leaderboardPublished: false,
          individualRegistrationOpen: individualRegistration.isOpen,
          individualRegistrationOpensAt: individualRegistration.opensAt,
          teamRegistrationsOpen: EVENT_CONFIG.registrationsOpen,
        },
        individualRegistration,
      },
      { headers: { 'Cache-Control': 'public, max-age=15, s-maxage=30, stale-while-revalidate=60' } }
    );
  }
}
