/**
 * KAIROS 2027 — GOOGLE DRIVE & SHEETS REGISTRATION SYNC ENGINE
 *
 * Automatically forwards live student registrations to a Google Apps Script Webhook
 * deployed on the organizer's personal Google Drive / Google Sheet.
 *
 * Configured via process.env.GOOGLE_SHEET_WEBHOOK_URL or GOOGLE_DRIVE_WEBHOOK_URL
 */

export interface GoogleSheetRegistrationPayload {
  timestamp?: string;
  registrationId?: string;
  fullName: string;
  email: string;
  phone?: string;
  collegeRegNo?: string;
  institution?: string;
  department?: string;
  yearOfStudy?: string;
  city?: string;
  state?: string;
  preferredTrack?: string;
  tShirtSize?: string;
  githubUrl?: string;
  meetupProfileUrl?: string;
  meetupVerified?: boolean;
  awsBuilderCenterUrl?: string;
  teamCode?: string;
  teamStatus?: string;
  status?: string;
  source?: string;
}

export async function syncRegistrationToGoogleSheets(
  payload: GoogleSheetRegistrationPayload
): Promise<{ success: boolean; skipped?: boolean; error?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL || process.env.GOOGLE_DRIVE_WEBHOOK_URL;
  if (!webhookUrl || !webhookUrl.startsWith('http')) {
    // Graceful skip if webhook URL is not configured
    return { success: true, skipped: true };
  }

  try {
    const enrichedPayload = {
      ...payload,
      timestamp: payload.timestamp || new Date().toISOString(),
      source: payload.source || 'kairos-portal-registration',
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000); // 7s timeout

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enrichedPayload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(`[Google Sheets Sync] Webhook responded with status: ${res.status}`);
      return { success: false, error: `HTTP ${res.status}` };
    }

    return { success: true };
  } catch (err: any) {
    console.error('[Google Sheets Sync Error]:', err?.message || err);
    return { success: false, error: err?.message || 'Failed to sync to Google Sheets' };
  }
}
