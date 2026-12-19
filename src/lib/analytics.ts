/**
 * Lightweight, cookie-free client analytics event helper for KAIROS 2027.
 * Dispatches standard CustomEvents and pushes to window.dataLayer when present
 * (e.g., GTM / GA4 / Plausible integration configured via environment variables).
 * Never sets cookies, stores PII, or fires network requests without a configured tag.
 */

export type KairosEventName =
  | 'konfhub_registration_click'
  | 'pitch_template_download'
  | 'prospectus_download'
  | 'calendar_ics_download'
  | 'ai_referral_detected';

export interface KairosEventPayload {
  source?: string;
  path?: string;
  referrerHost?: string;
  label?: string;
}

const AI_REFERRER_HOSTS = [
  'chat.openai.com',
  'chatgpt.com',
  'perplexity.ai',
  'gemini.google.com',
  'claude.ai',
  'copilot.microsoft.com',
  'you.com',
];

export function trackKairosEvent(event: KairosEventName, payload: KairosEventPayload = {}): void {
  if (typeof window === 'undefined') return;
  const detail = {
    event,
    ...payload,
    path: payload.path || window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  window.dispatchEvent(new CustomEvent('kairos-analytics', { detail }));

  const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(detail);
  }
}

export function detectAiReferral(): string | null {
  if (typeof document === 'undefined' || !document.referrer) return null;
  try {
    const host = new URL(document.referrer).hostname.toLowerCase();
    const matched = AI_REFERRER_HOSTS.find((aiHost) => host === aiHost || host.endsWith(`.${aiHost}`));
    if (matched) {
      trackKairosEvent('ai_referral_detected', { referrerHost: matched });
      return matched;
    }
  } catch {
    // Ignore malformed referrer URLs
  }
  return null;
}
