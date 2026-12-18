/**
 * KAIROS 2027 — TRANSACTIONAL EMAIL ENGINE
 * Powered by Amazon Simple Email Service (AWS SES) SDK v3 with local test simulation fallback.
 */

import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import crypto from 'crypto';
import { db } from './db';
import type { EmailPayload } from '@/types';

const DEFAULT_FROM = process.env.AWS_SES_FROM_EMAIL || process.env.EMAIL_FROM || 'sistawscc@gmail.com';
export const SPONSOR_NOTIFY_EMAIL = (process.env.SPONSOR_NOTIFY_EMAIL || 'sistawscc@gmail.com').trim().toLowerCase();
const SES_REGION = process.env.AWS_SES_REGION || process.env.AWS_REGION || 'ap-south-1';
const MAX_RETRY_ATTEMPTS = 3;
const DEDUPLICATION_WINDOW_MS = 10 * 60 * 1000;
const APP_BASE_URL = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kairos2027.in';

let sesClientInstance: SESClient | null = null;

function isPlaceholder(val?: string): boolean {
  if (!val) return true;
  const lower = val.trim().toLowerCase();
  return lower.includes('your-') || lower.includes('placeholder') || lower.includes('example') || lower === 'xxx';
}

function sanitizeSingleLine(str: string): string {
  return String(str || '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSESClient(): SESClient | null {
  const sesKey = process.env.AWS_SES_ACCESS_KEY_ID?.trim();
  const sesSecret = process.env.AWS_SES_SECRET_ACCESS_KEY?.trim();

  if (sesKey && sesSecret && !isPlaceholder(sesKey) && !isPlaceholder(sesSecret)) {
    if (!sesClientInstance) {
      sesClientInstance = new SESClient({
        region: SES_REGION,
        credentials: {
          accessKeyId: sesKey,
          secretAccessKey: sesSecret,
        },
      });
    }
    return sesClientInstance;
  }

  // Only treat AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY as explicit SES keys when not an ephemeral STS Lambda role token
  const key = process.env.AWS_ACCESS_KEY_ID?.trim();
  const sec = process.env.AWS_SECRET_ACCESS_KEY?.trim();
  const hasStsSessionToken = Boolean(process.env.AWS_SESSION_TOKEN);
  if (!hasStsSessionToken && key && sec && !isPlaceholder(key) && !isPlaceholder(sec)) {
    if (!sesClientInstance) {
      sesClientInstance = new SESClient({
        region: SES_REGION,
        credentials: {
          accessKeyId: key,
          secretAccessKey: sec,
        },
      });
    }
    return sesClientInstance;
  }

  if (
    process.env.AWS_SES_ENABLED === 'true' &&
    (process.env.AWS_EXECUTION_ENV || process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI)
  ) {
    if (!sesClientInstance) {
      sesClientInstance = new SESClient({ region: SES_REGION });
    }
    return sesClientInstance;
  }

  return null;
}

export function isSESConfigured(): boolean {
  const isTestMode = process.env.NODE_ENV === 'test' || process.env.KAIROS_EMAIL_TEST_MODE === 'true';
  if (isTestMode) return false;
  const sesKey = process.env.AWS_SES_ACCESS_KEY_ID?.trim();
  const sesSec = process.env.AWS_SES_SECRET_ACCESS_KEY?.trim();
  if (sesKey && sesSec && !isPlaceholder(sesKey) && !isPlaceholder(sesSec)) {
    return true;
  }
  if (process.env.AWS_SES_ENABLED === 'true' && Boolean(process.env.AWS_EXECUTION_ENV)) {
    return true;
  }
  if (process.env.AWS_SESSION_TOKEN) {
    // Ephemeral IAM role credentials inside AWS Lambda should not bypass SPONSOR_WEBHOOK_URL unless AWS_SES_ENABLED=true
    return false;
  }
  const key = process.env.AWS_ACCESS_KEY_ID?.trim();
  const sec = process.env.AWS_SECRET_ACCESS_KEY?.trim();
  return Boolean(key && sec && !isPlaceholder(key) && !isPlaceholder(sec));
}

export interface SendEmailOptions {
  simulated?: boolean;
  forceRetryAttempts?: number;
  skipDeduplication?: boolean;
}

export interface SendEmailResult {
  success: boolean;
  simulated: boolean;
  messageId?: string;
  attempts: number;
  duplicate?: boolean;
  suppressed?: boolean;
  error?: string;
}

export async function sendTransactionalEmail(
  payload: EmailPayload,
  options: SendEmailOptions = {}
): Promise<SendEmailResult> {
  const normTo = (payload.to || '').trim().toLowerCase();
  const template = payload.template || 'generic';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!normTo || !emailRegex.test(normTo)) {
    const errorMsg = `Invalid recipient email address: "${payload.to}"`;
    await db.addNotificationLog({
      to: normTo || 'unknown',
      subject: payload.subject,
      template,
      status: 'FAILED',
      attempts: 1,
      idempotencyKey: payload.idempotencyKey,
      error: errorMsg,
    });
    return {
      success: false,
      simulated: false,
      attempts: 1,
      error: errorMsg,
    };
  }

  const idempotencyKey =
    payload.idempotencyKey ||
    `${template}:${normTo}:${Buffer.from(payload.subject).toString('base64').substring(0, 16)}`;

  if (!options.skipDeduplication) {
    const existing = await db.getNotificationByIdempotencyKey(idempotencyKey);
    if (existing) {
      const logTime = new Date(existing.timestamp).getTime();
      const elapsed = Date.now() - logTime;
      if (elapsed < DEDUPLICATION_WINDOW_MS && (existing.status === 'DELIVERED' || existing.status === 'SIMULATED')) {
        await db.addNotificationLog({
          to: normTo,
          subject: payload.subject,
          template,
          status: 'SUPPRESSED_DUPLICATE',
          attempts: 0,
          idempotencyKey,
          messageId: existing.messageId,
        });
        return {
          success: true,
          simulated: existing.status === 'SIMULATED',
          messageId: existing.messageId,
          attempts: 0,
          duplicate: true,
          suppressed: true,
        };
      }
    }
  }

  const isTestMode =
    options.simulated ||
    process.env.NODE_ENV === 'test' ||
    process.env.KAIROS_EMAIL_TEST_MODE === 'true';

  const sesClient = getSESClient();

  if (isTestMode || !sesClient) {
    const simMessageId = `ses-sim-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
    await db.addNotificationLog({
      to: normTo,
      subject: payload.subject,
      template,
      status: 'SIMULATED',
      messageId: simMessageId,
      attempts: 1,
      idempotencyKey,
    });

    return {
      success: true,
      simulated: true,
      messageId: simMessageId,
      attempts: 1,
    };
  }

  let lastError: any = null;
  const maxAttempts = options.forceRetryAttempts || MAX_RETRY_ATTEMPTS;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const safeSubject = sanitizeSingleLine(payload.subject);
      const cleanReplyTo =
        payload.replyTo && emailRegex.test(payload.replyTo.trim())
          ? sanitizeSingleLine(payload.replyTo)
          : undefined;

      const command = new SendEmailCommand({
        Source: DEFAULT_FROM,
        Destination: { ToAddresses: [normTo] },
        ...(cleanReplyTo ? { ReplyToAddresses: [cleanReplyTo] } : {}),
        Message: {
          Subject: { Data: safeSubject, Charset: 'UTF-8' },
          Body: {
            Html: { Data: payload.html, Charset: 'UTF-8' },
            Text: { Data: payload.text, Charset: 'UTF-8' },
          },
        },
      });

      const response = await sesClient.send(command);
      const messageId = response.MessageId || `ses-${Date.now()}`;

      await db.addNotificationLog({
        to: normTo,
        subject: payload.subject,
        template,
        status: 'DELIVERED',
        messageId,
        attempts: attempt,
        idempotencyKey,
      });

      return {
        success: true,
        simulated: false,
        messageId,
        attempts: attempt,
      };
    } catch (err: any) {
      lastError = err;
      const isRetryable =
        err.name === 'ThrottlingException' ||
        err.name === 'ServiceUnavailable' ||
        err.$metadata?.httpStatusCode >= 500;

      if (!isRetryable || attempt === maxAttempts) {
        break;
      }

      const backoffMs = Math.min(100 * Math.pow(2, attempt), 2000);
      await new Promise((resolve) => setTimeout(resolve, backoffMs));
    }
  }

  const errorMsg = lastError?.message || 'AWS SES delivery failed after maximum retry attempts.';
  await db.addNotificationLog({
    to: normTo,
    subject: payload.subject,
    template,
    status: 'FAILED',
    attempts: maxAttempts,
    idempotencyKey,
    error: errorMsg,
  });

  return {
    success: false,
    simulated: false,
    attempts: maxAttempts,
    error: errorMsg,
  };
}

export interface WrapEmailOptions {
  title: string;
  preheader?: string;
  badgeText?: string;
  bodyHtml: string;
  actionUrl?: string;
  actionLabel?: string;
  secondaryInfoBox?: string;
}

export function wrapKairosEmail(opts: WrapEmailOptions): string {
  const safeTitle = escapeHtml(opts.title);
  const safePreheader = escapeHtml(opts.preheader || opts.title);
  const safeBadge = opts.badgeText ? escapeHtml(opts.badgeText) : '';
  const safeActionUrl = opts.actionUrl ? escapeHtml(opts.actionUrl) : '';
  const safeActionLabel = opts.actionLabel ? escapeHtml(opts.actionLabel) : '';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    body { margin: 0; padding: 0; background-color: #070712; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f1f5f9; -webkit-font-smoothing: antialiased; }
    .container { max-width: 600px; margin: 32px auto; background-color: #0d0d1e; border: 1px solid rgba(147, 51, 234, 0.3); border-radius: 20px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
    .header { padding: 32px 32px 24px 32px; background: linear-gradient(180deg, rgba(147, 51, 234, 0.15) 0%, rgba(13, 13, 30, 0) 100%); text-align: center; border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
    .brand-title { font-size: 24px; font-weight: 900; letter-spacing: -0.025em; color: #ffffff; margin: 12px 0 4px 0; }
    .brand-sub { font-size: 13px; color: #94a3b8; margin: 0; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-family: monospace; font-weight: bold; background-color: rgba(147, 51, 234, 0.2); color: #c084fc; border: 1px solid rgba(147, 51, 234, 0.4); margin-bottom: 8px; }
    .content { padding: 32px; font-size: 14px; line-height: 1.65; color: #cbd5e1; }
    .box { background-color: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255, 255, 255, 0.1); border-left: 4px solid #a855f7; border-radius: 12px; padding: 16px 20px; margin: 24px 0; }
    .btn { display: inline-block; padding: 14px 28px; background: linear-gradient(90deg, #7e22ce 0%, #a855f7 100%); color: #ffffff !important; font-size: 14px; font-weight: bold; text-decoration: none; border-radius: 12px; text-align: center; margin: 16px 0; }
    .footer { padding: 24px 32px; background-color: #070712; border-top: 1px solid rgba(255, 255, 255, 0.06); font-size: 12px; color: #64748b; line-height: 1.5; text-align: center; }
    .footer a { color: #a855f7; text-decoration: none; }
  </style>
</head>
<body>
  <div style="display: none; max-height: 0px; overflow: hidden;">${safePreheader}</div>
  <div class="container">
    <div class="header">
      ${safeBadge ? `<div class="badge">${safeBadge}</div>` : ''}
      <div class="brand-title">KAIROS 2027</div>
      <div class="brand-sub">48-Hour AWS Student Hackathon · Sathyabama Institute of Science and Technology</div>
    </div>
    <div class="content">
      ${opts.bodyHtml}
      ${opts.secondaryInfoBox ? `<div class="box">${opts.secondaryInfoBox}</div>` : ''}
      ${safeActionUrl && safeActionLabel ? `<div style="text-align: center; margin: 28px 0;"><a href="${safeActionUrl}" class="btn" target="_blank" rel="noopener noreferrer">${safeActionLabel} →</a></div>` : ''}
    </div>
    <div class="footer">
      <p style="margin: 0 0 8px 0;">Organized by <strong>AWS Student Builder Group (SIST Chapter)</strong></p>
      <p style="margin: 0 0 8px 0;">Sathyabama Indoor Stadium, Jeppiaar Nagar, Rajiv Gandhi Salai, Chennai, Tamil Nadu 600119</p>
      <p style="margin: 0;">Have questions? Reach our operations team at <a href="mailto:${escapeHtml(DEFAULT_FROM)}">${escapeHtml(DEFAULT_FROM)}</a></p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export function generateIdempotencyKey(prefix: string, ...parts: string[]): string {
  const joined = parts.map((p) => (p || '').trim().toLowerCase()).join(':');
  const hash = crypto.createHash('sha256').update(joined).digest('hex').substring(0, 16);
  return `${prefix}:${hash}`;
}

export function buildRegistrationConfirmationEmail(data: {
  to: string;
  fullName: string;
  track?: string;
  registrationId?: string;
  institution?: string;
  departmentAndCourse?: string;
  meetupProfileUrl?: string;
  awsBuilderId?: string;
}): EmailPayload {
  const regId = data.registrationId || `REG-${Date.now().toString(36).toUpperCase()}`;
  const subject = `KAIROS 2027 — Interest Confirmed [${regId}]`;
  const safeName = escapeHtml(data.fullName);
  const safeInstitution = data.institution ? escapeHtml(data.institution) : '';
  const safeDept = data.departmentAndCourse ? escapeHtml(data.departmentAndCourse) : '';

  const html = wrapKairosEmail({
    title: subject,
    preheader: `Your interest for KAIROS 2027 has been confirmed (${regId}).`,
    badgeText: 'INTEREST CONFIRMED',
    bodyHtml: `
      <p>Hello <strong>${safeName}</strong>,</p>
      <p>Thank you for registering your interest in <strong>KAIROS 2027</strong> — India's national 48-hour AWS Cloud Hackathon at Sathyabama IST, Chennai (22–24 January 2027).</p>
      <p>Your details, Meetup confirmation, and AWS Builder ID have been recorded. <strong>Join the WhatsApp group in Step 3 to receive further updates and instructions.</strong></p>
    `,
    secondaryInfoBox: `
      <div style="font-size: 13px; color: #94a3b8; font-family: monospace;">REFERENCE ID: <strong style="color: #ffffff;">${escapeHtml(regId)}</strong></div>
      ${safeInstitution ? `<div style="font-size: 13px; color: #94a3b8; margin-top: 4px;">COLLEGE: <strong style="color: #ffffff;">${safeInstitution}</strong></div>` : ''}
      ${safeDept ? `<div style="font-size: 13px; color: #94a3b8; margin-top: 4px;">DEPT &amp; COURSE: <strong style="color: #c084fc;">${safeDept}</strong></div>` : ''}
      <div style="font-size: 13px; color: #94a3b8; margin-top: 4px;">NEXT STEP: <strong style="color: #34d399;">Join WhatsApp Group in Step 3 for Updates &amp; Instructions</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 4px;">GRAND FINALE: <strong style="color: #ffffff;">22–24 January 2027 · Sathyabama Indoor Stadium, Chennai</strong></div>
    `,
    actionUrl: `${APP_BASE_URL}/tracks`,
    actionLabel: 'Explore 5 Innovation Tracks',
  });

  const text = `Hello ${data.fullName},\n\nYour interest for KAIROS 2027 has been confirmed!\n\nReference ID: ${regId}${data.institution ? `\nCollege: ${data.institution}` : ''}${data.departmentAndCourse ? `\nDepartment & Course: ${data.departmentAndCourse}` : ''}\nNext step: Join the WhatsApp group in Step 3 on ${APP_BASE_URL}/register to receive further updates and instructions.\nEvent Dates: 22–24 January 2027\nVenue: Sathyabama Indoor Stadium, Chennai\n\nExplore tracks: ${APP_BASE_URL}/tracks\n\nAWS Student Builder Group (SIST Chapter)`;

  return {
    to: data.to,
    subject,
    html,
    text,
    template: 'registration-confirmation',
    idempotencyKey: `reg-confirm:${data.to}:${regId}`,
  };
}

export interface SponsorInquiryNotificationInput {
  inquiryId: string;
  companyName: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone?: string;
  interestedTierLabel: string;
  customRequirements?: string;
  createdAt?: string;
}

export function buildSponsorInquiryNotificationEmail(
  data: SponsorInquiryNotificationInput
): EmailPayload {
  const cleanCompany = sanitizeSingleLine(data.companyName);
  const cleanContact = sanitizeSingleLine(data.contactPerson);
  const cleanEmail = sanitizeSingleLine(data.contactEmail).toLowerCase();
  const cleanPhone = sanitizeSingleLine(data.contactPhone || '');
  const cleanTier = sanitizeSingleLine(data.interestedTierLabel);
  const cleanRequirements = String(data.customRequirements || '').trim();
  const cleanInquiryId = sanitizeSingleLine(data.inquiryId);

  const subject = `KAIROS 2027 Sponsor Proposal: ${cleanCompany} (${cleanTier})`;
  const safeCompany = escapeHtml(cleanCompany);
  const safeContact = escapeHtml(cleanContact);
  const safeEmail = escapeHtml(cleanEmail);
  const safePhone = cleanPhone ? escapeHtml(cleanPhone) : 'Not provided';
  const safeTier = escapeHtml(cleanTier);
  const safeRequirements = cleanRequirements
    ? escapeHtml(cleanRequirements).replace(/\r?\n/g, '<br />')
    : 'None specified';
  const submittedAtIst = new Date(data.createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const html = wrapKairosEmail({
    title: subject,
    preheader: `New partnership inquiry from ${cleanCompany} (${cleanTier}).`,
    badgeText: 'CORPORATE SPONSORSHIP INQUIRY',
    bodyHtml: `
      <p>A new <strong>Corporate Partnership Proposal</strong> has been submitted via <a href="${escapeHtml(APP_BASE_URL)}/sponsors" style="color: #c084fc;">kairos2027.in/sponsors</a>.</p>
      <p>Reply directly to this email to respond to <strong>${safeContact}</strong> (<a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a>).</p>
    `,
    secondaryInfoBox: `
      <div style="font-size: 13px; color: #94a3b8; font-family: monospace;">INQUIRY ID: <strong style="color: #ffffff;">${escapeHtml(cleanInquiryId)}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 6px;">SUBMITTED (IST): <strong style="color: #ffffff;">${escapeHtml(submittedAtIst)}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 6px;">ORGANIZATION: <strong style="color: #ffffff;">${safeCompany}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 6px;">PARTNERSHIP TIER: <strong style="color: #c084fc;">${safeTier}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 6px;">CONTACT PERSON: <strong style="color: #ffffff;">${safeContact}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 6px;">CORPORATE EMAIL: <strong style="color: #38bdf8;">${safeEmail}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 6px;">PHONE / WHATSAPP: <strong style="color: #ffffff;">${safePhone}</strong></div>
      <div style="font-size: 13px; color: #94a3b8; margin-top: 10px;">CUSTOM REQUIREMENTS / QUESTIONS:</div>
      <div style="font-size: 13px; color: #e2e8f0; margin-top: 4px;">${safeRequirements}</div>
    `,
    actionUrl: `mailto:${cleanEmail}?subject=${encodeURIComponent(`Re: KAIROS 2027 Corporate Partnership — ${cleanCompany}`)}`,
    actionLabel: `Reply to ${cleanContact}`,
  });

  const text = [
    'KAIROS 2027 — NEW CORPORATE PARTNERSHIP PROPOSAL',
    '====================================================',
    `Inquiry ID        : ${cleanInquiryId}`,
    `Submitted (IST)   : ${submittedAtIst}`,
    `Organization      : ${cleanCompany}`,
    `Partnership Tier  : ${cleanTier}`,
    `Contact Person    : ${cleanContact}`,
    `Corporate Email   : ${cleanEmail}`,
    `Phone / WhatsApp  : ${cleanPhone || 'Not provided'}`,
    '',
    'Custom Requirements / Questions:',
    cleanRequirements || 'None specified',
  ].join('\n');

  return {
    to: SPONSOR_NOTIFY_EMAIL,
    replyTo: cleanEmail,
    subject,
    html,
    text,
    template: 'sponsor-inquiry-notification',
    idempotencyKey: generateIdempotencyKey('sponsor-inquiry', cleanInquiryId, cleanEmail),
  };
}

export interface SponsorEmailDispatchResult {
  delivered: boolean;
  channel: 'ses' | 'resend' | 'webhook' | 'simulated';
  messageId?: string;
  error?: string;
}

/**
 * Dispatch a sponsor inquiry notification email to sistawscc@gmail.com.
 * Tries configured AWS SES first, then Resend HTTPS API, then Google Apps Script
 * MailApp webhook (SPONSOR_WEBHOOK_URL / SPONSOR_EMAIL_WEBHOOK_URL), and falls back
 * cleanly to audited local simulation without throwing.
 */
export async function dispatchSponsorInquiryEmail(
  data: SponsorInquiryNotificationInput
): Promise<SponsorEmailDispatchResult> {
  const payload = buildSponsorInquiryNotificationEmail(data);
  let lastError: string | undefined;

  // 1. AWS SES (if credentials are configured)
  if (isSESConfigured()) {
    const sesResult = await sendTransactionalEmail(payload);
    if (sesResult.success && !sesResult.simulated) {
      return {
        delivered: true,
        channel: 'ses',
        messageId: sesResult.messageId,
      };
    }
    lastError = sesResult.error;
  }

  // 2. Resend HTTPS API (if RESEND_API_KEY is configured)
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  if (
    resendKey &&
    !isPlaceholder(resendKey) &&
    process.env.KAIROS_EMAIL_TEST_MODE !== 'true'
  ) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8_000);
      const fromAddress =
        sanitizeSingleLine(process.env.RESEND_FROM_EMAIL || '') ||
        'KAIROS 2027 Sponsors <onboarding@resend.dev>';

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [payload.to],
          ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const resBody: any = await res.json().catch(() => ({}));
      if (res.ok && resBody?.id) {
        await db.addNotificationLog({
          to: payload.to,
          subject: payload.subject,
          template: payload.template || 'sponsor-inquiry-notification',
          status: 'DELIVERED',
          messageId: String(resBody.id),
          attempts: 1,
          idempotencyKey: payload.idempotencyKey,
        });
        return {
          delivered: true,
          channel: 'resend',
          messageId: String(resBody.id),
        };
      }
      lastError = resBody?.message || `Resend returned HTTP ${res.status}`;
    } catch (err: any) {
      lastError = err?.message || 'Resend dispatch error';
    }
  }

  // 3. Dedicated Google Apps Script MailApp Webhook (SPONSOR_WEBHOOK_URL / SPONSOR_EMAIL_WEBHOOK_URL)
  const webhookUrl = (
    process.env.SPONSOR_WEBHOOK_URL ||
    process.env.SPONSOR_EMAIL_WEBHOOK_URL ||
    ''
  ).trim();
  if (webhookUrl.startsWith('https://') || webhookUrl.startsWith('http://')) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8_000);

      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        redirect: 'follow',
        body: JSON.stringify({
          action: 'sponsor_inquiry',
          to: payload.to,
          replyTo: payload.replyTo,
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
          inquiryId: data.inquiryId,
          companyName: data.companyName,
          contactPerson: data.contactPerson,
          contactEmail: data.contactEmail,
          contactPhone: data.contactPhone || '',
          interestedTier: data.interestedTierLabel,
          customRequirements: data.customRequirements || '',
          timestamp: data.createdAt || new Date().toISOString(),
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const resText = await res.text().catch(() => '');
      let resJson: any = {};
      try {
        resJson = JSON.parse(resText);
      } catch {
        resJson = {};
      }

      if (res.ok && resJson.success !== false) {
        const messageId = String(resJson.messageId || `webhook-${Date.now()}`);
        await db.addNotificationLog({
          to: payload.to,
          subject: payload.subject,
          template: payload.template || 'sponsor-inquiry-notification',
          status: 'DELIVERED',
          messageId,
          attempts: 1,
          idempotencyKey: payload.idempotencyKey,
        });
        return {
          delivered: true,
          channel: 'webhook',
          messageId,
        };
      }
      lastError = resJson?.error || `Sponsor webhook returned HTTP ${res.status}`;
    } catch (err: any) {
      lastError = err?.message || 'Sponsor webhook dispatch failed';
    }
  }

  // 4. Local simulation / audit log fallback (prevents throwing if no mailer env is active)
  const simResult = await sendTransactionalEmail(payload, { simulated: true });
  return {
    delivered: false,
    channel: 'simulated',
    messageId: simResult.messageId,
    error: lastError,
  };
}
