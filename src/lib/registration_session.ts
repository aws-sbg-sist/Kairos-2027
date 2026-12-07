/**
 * KAIROS 2027 — SERVER-ONLY INDIVIDUAL REGISTRATION SESSION & WHATSAPP GATE
 *
 * Uses HMAC-SHA256 signed HTTP-only cookies to link Step 1 (Individual Details)
 * to Step 2 (Meetup + AWS Builder ID confirmation), ensuring the private WhatsApp
 * group link is returned strictly after completing both prerequisites.
 */

import crypto from 'crypto';

export const REGISTRATION_COOKIE_NAME = 'kairos_reg_session';

const globalForSecrets = globalThis as typeof globalThis & {
  __kairosRegDevSecret?: string;
};

const DEFAULT_WHATSAPP_GROUP_INVITE_URL =
  'https://chat.whatsapp.com/BNpMl8JMTnGBtNpHKinfIH?s=cl&p=a&iam=2';

/**
 * Returns the server-only WhatsApp group invite URL for Step 3 verified registrants.
 * Prefers KAIROS_WHATSAPP_GROUP_URL from server env when valid, falling back to
 * the official invite URL so production deployments never return null in Step 3.
 */
export function getWhatsappGroupInviteUrl(): string {
  const url = process.env.KAIROS_WHATSAPP_GROUP_URL?.trim();
  if (url && /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+/i.test(url)) {
    return url;
  }
  return DEFAULT_WHATSAPP_GROUP_INVITE_URL;
}

export interface RegistrationSession {
  registrationId: string;
  email: string;
  fullName: string;
  step2Completed: boolean;
  issuedAt: number;
}

function getRegistrationSecret(): string {
  const secret =
    process.env.REGISTRATION_SESSION_SECRET?.trim() ||
    process.env.STUDENT_AUTH_SECRET?.trim() ||
    process.env.SESSION_SECRET?.trim() ||
    process.env.ADMIN_MASTER_SECRET?.trim();

  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('ADMIN_MASTER_SECRET (or SESSION_SECRET) is required in production');
    }
    if (!globalForSecrets.__kairosRegDevSecret) {
      globalForSecrets.__kairosRegDevSecret = crypto.randomBytes(32).toString('hex');
    }
    return globalForSecrets.__kairosRegDevSecret;
  }
  return secret;
}

export function createRegistrationSessionToken(
  payload: Omit<RegistrationSession, 'issuedAt'>
): string {
  const secret = getRegistrationSecret();
  const session: RegistrationSession = {
    ...payload,
    email: payload.email.trim().toLowerCase(),
    issuedAt: Date.now(),
  };
  const encodedPayload = Buffer.from(JSON.stringify(session), 'utf-8').toString('base64url');
  const hmac = crypto.createHmac('sha256', secret).update(encodedPayload).digest('hex');
  return `${encodedPayload}.${hmac}`;
}

export function verifyRegistrationSessionToken(token: string): RegistrationSession | null {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [encodedPayload, signature] = parts;
    if (!encodedPayload || !/^[a-f0-9]{64}$/i.test(signature)) return null;

    const secret = getRegistrationSecret();
    const expectedSig = crypto.createHmac('sha256', secret).update(encodedPayload).digest('hex');
    const sigBuf = Buffer.from(signature.toLowerCase(), 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const rawPayload = Buffer.from(encodedPayload, 'base64url').toString('utf-8');
    const parsed = JSON.parse(rawPayload) as RegistrationSession;
    // Session valid for 7 days
    if (!parsed?.registrationId || !parsed?.email || Date.now() - parsed.issuedAt > 7 * 24 * 60 * 60 * 1000) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getRegistrationSession(): Promise<RegistrationSession | null> {
  try {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    const token = cookieStore.get(REGISTRATION_COOKIE_NAME)?.value;
    if (!token) return null;
    return verifyRegistrationSessionToken(token);
  } catch {
    return null;
  }
}
