import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { hasValidCloudFrontOriginSecret } from '@/lib/cdn';

export async function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const isTrustedCdnRequest = hasValidCloudFrontOriginSecret(request.headers);

  // Allow requests proxied through Amazon CloudFront (verified via CDN_ORIGIN_SECRET),
  // while redirecting direct AWS Lambda Function URL (.on.aws) and apex domain visits to www.kairos2027.in.
  if ((host.endsWith('.on.aws') && !isTrustedCdnRequest) || host === 'kairos2027.in') {
    const url = request.nextUrl.clone();
    url.host = 'www.kairos2027.in';
    url.protocol = 'https:';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;

  // Deflect any legacy admin panel requests to home
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const homeTarget = isTrustedCdnRequest
      ? 'https://www.kairos2027.in/'
      : new URL('/', request.url);
    return NextResponse.redirect(homeTarget);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|assets).*)',
  ],
};
