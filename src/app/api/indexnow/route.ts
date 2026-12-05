import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getAllPublicUrls, getIndexNowKey, submitIndexNow } from '@/lib/indexnow';
import { getSiteUrl } from '@/lib/site';

function isAuthorized(req: Request): boolean {
  const secret = process.env.ADMIN_MASTER_SECRET;
  if (!secret || secret.length < 12) return false;
  const authHeader = req.headers.get('authorization') || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const custom = req.headers.get('x-indexnow-secret')?.trim() || '';
  const provided = bearer || custom;
  if (!provided) return false;

  const expectedBuf = Buffer.from(secret);
  const providedBuf = Buffer.from(provided);
  return expectedBuf.length === providedBuf.length && crypto.timingSafeEqual(expectedBuf, providedBuf);
}

export async function GET() {
  const baseUrl = getSiteUrl();
  const urls = getAllPublicUrls();
  return NextResponse.json({
    protocol: 'IndexNow 1.0',
    host: new URL(baseUrl).host,
    keyLocation: `${baseUrl}/${getIndexNowKey()}.txt`,
    indexedRouteCount: urls.length,
    sitemapUrl: `${baseUrl}/sitemap.xml`,
  });
}

export async function POST(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  let customUrls: string[] | undefined;
  try {
    const body = await req.json();
    if (Array.isArray(body?.urls)) {
      customUrls = body.urls.filter((u: unknown): u is string => typeof u === 'string' && u.length > 0).slice(0, 100);
    }
  } catch {
    // Default to submitting all public routes from sitemap SSOT
  }

  try {
    const result = await submitIndexNow(customUrls);
    return NextResponse.json(
      {
        success: result.ok,
        status: result.status,
        submittedCount: result.submittedCount,
        message: result.message,
      },
      { status: result.ok ? 200 : 502 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'IndexNow request failed',
      },
      { status: 500 }
    );
  }
}
