import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const PROSPECTUS_FILENAME = 'KAIROS_2027_Sponsorship_Prospectus.pdf';

/**
 * Serves the official KAIROS 2027 Sponsorship Prospectus PDF directly from the
 * application origin with Content-Disposition headers so mobile browsers,
 * in-app webviews, and corporate networks behind Supabase DNS blocks download cleanly.
 */
export async function GET(request: Request) {
  try {
    const filePath = path.join(
      process.cwd(),
      'public',
      'assets',
      'downloads',
      PROSPECTUS_FILENAME
    );
    const pdfBuffer = await fs.readFile(filePath);
    const url = new URL(request.url);
    const disposition = url.searchParams.get('inline') === '1' ? 'inline' : 'attachment';

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${disposition}; filename="${PROSPECTUS_FILENAME}"`,
        'Content-Length': String(pdfBuffer.byteLength),
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (err) {
    console.error('[GET /api/prospectus] Failed to read prospectus PDF:', err);
    return NextResponse.json(
      { error: 'Sponsorship Prospectus PDF is temporarily unavailable. Please email sistawscc@gmail.com.' },
      { status: 500 }
    );
  }
}
