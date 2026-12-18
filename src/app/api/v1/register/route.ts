import { NextResponse } from 'next/server';
import { KONFHUB_REGISTRATION_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    success: true,
    partner: 'KonfHub',
    registrationUrl: KONFHUB_REGISTRATION_URL,
    retiredSteps: true,
  });
}

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      code: 'MOVED_TO_KONFHUB',
      error: 'On-site registration has been retired. Register exclusively through KonfHub.',
      registrationUrl: KONFHUB_REGISTRATION_URL,
    },
    { status: 410 }
  );
}
