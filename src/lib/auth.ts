import crypto from 'crypto';
import { cookies } from 'next/headers';

export const COOKIE_NAME = 'kairos_admin_session';

const globalForAuth = globalThis as typeof globalThis & {
  __kairosAdminDevSecret?: string;
};

export interface AdminSession {
  organizerRole: string;
  isSuperadmin: boolean;
  authenticatedAt: number;
}

function getMasterSecret(): string {
  const secret = process.env.ADMIN_MASTER_SECRET?.trim() || process.env.SESSION_SECRET?.trim();
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('ADMIN_MASTER_SECRET (or SESSION_SECRET) environment variable is mandatory in production');
    }
    if (!globalForAuth.__kairosAdminDevSecret) {
      globalForAuth.__kairosAdminDevSecret = crypto.randomBytes(32).toString('hex');
    }
    return globalForAuth.__kairosAdminDevSecret;
  }
  return secret;
}

export function isAdminAuthConfigured(): boolean {
  const secret = process.env.ADMIN_MASTER_SECRET?.trim() || process.env.SESSION_SECRET?.trim();
  return Boolean(secret && secret.length >= 16);
}

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createAdminToken(organizerRole = 'Organizer Admin'): string {
  const secret = getMasterSecret();
  const payload = JSON.stringify({
    organizerRole,
    isSuperadmin: true,
    authenticatedAt: Date.now(),
  });
  const encoded = Buffer.from(payload, 'utf-8').toString('base64url');
  const hmac = crypto.createHmac('sha256', secret).update(encoded).digest('hex');
  return `${encoded}.${hmac}`;
}

export function verifyAdminToken(token: string): AdminSession | null {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    if (!encoded || !/^[a-f0-9]{64}$/i.test(sig)) return null;

    const secret = getMasterSecret();
    const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('hex');
    if (!timingSafeMatch(sig.toLowerCase(), expectedSig)) {
      return null;
    }

    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as AdminSession;
    if (!parsed?.authenticatedAt || Date.now() - parsed.authenticatedAt > 7 * 24 * 60 * 60 * 1000) {
      return null;
    }

    return {
      organizerRole: parsed.organizerRole || 'Organizer Admin',
      isSuperadmin: Boolean(parsed.isSuperadmin),
      authenticatedAt: parsed.authenticatedAt,
    };
  } catch {
    return null;
  }
}

export function verifyAdminPasskey(passkey: string): boolean {
  if (!passkey || !isAdminAuthConfigured()) return false;
  const secret = process.env.ADMIN_MASTER_SECRET?.trim() || process.env.SESSION_SECRET?.trim();
  if (!secret) return false;
  return timingSafeMatch(passkey.trim(), secret);
}

export async function getCurrentAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;
    return verifyAdminToken(token);
  } catch {
    return null;
  }
}

export async function verifyAdminRequest(req: Request): Promise<AdminSession | null> {
  const authHeader = req.headers.get('authorization')?.trim() || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (verifyAdminPasskey(token)) {
      return {
        organizerRole: 'Bearer Admin',
        isSuperadmin: true,
        authenticatedAt: Date.now(),
      };
    }
    const verifiedToken = verifyAdminToken(token);
    if (verifiedToken) return verifiedToken;
  }

  return getCurrentAdminSession();
}
