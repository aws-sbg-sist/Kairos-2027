/**
 * Canonical Site Configuration for KAIROS 2027
 * Guarantees all canonical tags, sitemaps, robots.txt, and metadata point
 * to https://www.kairos2027.in regardless of PaaS host headers or RENDER_EXTERNAL_URL.
 */

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL;
  if (
    envUrl &&
    !envUrl.includes('onrender.com') &&
    !(process.env.NODE_ENV === 'production' && /localhost|127\.0\.0\.1/i.test(envUrl))
  ) {
    return envUrl.replace(/\/$/, '');
  }
  return 'https://www.kairos2027.in';
}

export const SITE_URL = getSiteUrl();
