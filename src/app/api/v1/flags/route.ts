import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const flags = await db.getFeatureFlags();
    return NextResponse.json({ success: true, flags });
  } catch (err) {
    return NextResponse.json({
      success: true,
      flags: {
        registrationOpen: true,
        prizePoolConfirmed: true,
        demoSandboxMode: true,
        announcementBanner: 'NATIONAL APPLICATIONS OPEN NOW • 48-HOUR IN-PERSON CLOUD HACKATHON • SATHYABAMA CHENNAI',
        registrationDeadline: '2026-12-28T23:59:59+05:30',
        leaderboardPublished: true
      }
    });
  }
}
