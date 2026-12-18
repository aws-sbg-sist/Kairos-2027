import { NextResponse } from 'next/server';
import { KONFHUB_REGISTRATION_URL } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      code: 'MOVED_TO_KONFHUB',
      error: 'Multi-step registration has been retired. Register exclusively through KonfHub.',
      registrationUrl: KONFHUB_REGISTRATION_URL,
    },
    { status: 410 }
  );
}
