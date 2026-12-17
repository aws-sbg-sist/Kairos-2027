/**
 * Edge-safe helpers for verifying Amazon CloudFront origin requests and
 * parsing viewer client IP addresses without Node built-in dependencies.
 */

export const CDN_ORIGIN_HEADER = 'x-kairos-cdn-key';

export interface HeaderReader {
  get(name: string): string | null | undefined;
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const bufA = encoder.encode(a);
  const bufB = encoder.encode(b);
  const len = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;
  for (let i = 0; i < len; i++) {
    diff |= (bufA[i] ?? 0) ^ (bufB[i] ?? 0);
  }
  return diff === 0;
}

/**
 * Verifies the shared CloudFront custom origin header against CDN_ORIGIN_SECRET.
 * Always returns false when CDN_ORIGIN_SECRET is unset or empty.
 */
export function hasValidCloudFrontOriginSecret(headers: HeaderReader): boolean {
  const expected = process.env.CDN_ORIGIN_SECRET?.trim() || '';
  if (!expected) return false;
  const supplied = headers.get(CDN_ORIGIN_HEADER)?.trim() || '';
  if (!supplied) return false;
  return timingSafeStringEqual(supplied, expected);
}

/**
 * Extracts the bare IP literal from CloudFront-Viewer-Address ("IPv4:port" or "[IPv6]:port").
 */
export function parseCloudFrontViewerAddress(raw: string | null | undefined): string | null {
  const val = raw?.trim();
  if (!val) return null;

  if (val.startsWith('[')) {
    const closeIdx = val.indexOf(']');
    if (closeIdx > 1) {
      return val.slice(1, closeIdx).trim();
    }
    return null;
  }

  const colonCount = (val.match(/:/g) || []).length;
  if (colonCount === 1) {
    const idx = val.indexOf(':');
    return val.slice(0, idx).trim();
  }

  return val;
}
