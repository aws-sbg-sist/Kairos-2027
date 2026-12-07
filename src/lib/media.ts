/**
 * KAIROS 2027 — CLOUD MEDIA & ASSET RESOLVER
 *
 * Offloads heavy media delivery (PDFs) from local PaaS hosting to Supabase Storage CDN.
 */

const SUPABASE_STORAGE_BASE =
  (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://nwdpzcaxmfvcobnfwdwa.supabase.co') +
  '/storage/v1/object/public/assets';

export function getCloudAssetUrl(assetPath: string): string {
  if (!assetPath) return '';
  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }

  const clean = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;

  if (clean.startsWith('assets/')) {
    const filename = clean.replace(/^assets\//, '');
    return `${SUPABASE_STORAGE_BASE}/${filename}`;
  }

  if (clean.startsWith('docs/')) {
    const filename = clean.replace(/^docs\//, '');
    return `${SUPABASE_STORAGE_BASE}/docs/${filename}`;
  }

  return `${SUPABASE_STORAGE_BASE}/${clean}`;
}

export const CLOUD_ASSETS = {
  sponsorshipProspectusPdf: '/api/prospectus',
  sponsorshipProspectusStatic: '/assets/downloads/KAIROS_2027_Sponsorship_Prospectus.pdf',
} as const;
