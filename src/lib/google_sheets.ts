/**
 * KAIROS 2027 — GOOGLE DRIVE & SHEETS REGISTRATION SYNC ENGINE
 *
 * Automatically forwards live individual registrations to a Google Apps Script Webhook
 * deployed on the organizer's personal Google Drive / Google Sheet.
 * Each submission creates its own dedicated folder in Google Drive alongside a
 * live tracking row in the master Google Sheet.
 *
 * Configured via process.env.GOOGLE_SHEET_WEBHOOK_URL or GOOGLE_DRIVE_WEBHOOK_URL
 */

export interface GoogleSheetRegistrationPayload {
  action?: 'step1_create_folder' | 'step2_complete_folder';
  timestamp?: string;
  registrationId?: string;
  fullName: string;
  email: string;
  phone?: string;
  collegeRegNo?: string;
  institution?: string;
  department?: string;
  departmentAndCourse?: string;
  yearOfStudy?: string;
  previousHackathonExperience?: 'Yes' | 'No';
  city?: string;
  state?: string;
  preferredTrack?: string;
  tShirtSize?: string;
  githubUrl?: string;
  meetupProfileUrl?: string;
  meetupVerified?: boolean;
  awsBuilderCenterUrl?: string;
  awsBuilderId?: string;
  step2Completed?: boolean;
  driveFolderId?: string;
  teamCode?: string;
  teamStatus?: string;
  status?: string;
  source?: string;
}

export async function syncRegistrationToGoogleSheets(
  payload: GoogleSheetRegistrationPayload
): Promise<{
  success: boolean;
  skipped?: boolean;
  folderId?: string;
  folderUrl?: string;
  error?: string;
}> {
  const webhookUrl =
    process.env.GOOGLE_SHEET_WEBHOOK_URL || process.env.GOOGLE_DRIVE_WEBHOOK_URL;
  if (!webhookUrl || !webhookUrl.startsWith('http')) {
    return { success: true, skipped: true };
  }

  try {
    const enrichedPayload = {
      ...payload,
      action: payload.action || (payload.step2Completed ? 'step2_complete_folder' : 'step1_create_folder'),
      timestamp: payload.timestamp || new Date().toISOString(),
      source: payload.source || 'kairos-portal-individual-registration',
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12_000); // 12s timeout for Drive folder + Doc creation

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      redirect: 'follow',
      body: JSON.stringify(enrichedPayload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(`[Google Drive Sync] Webhook responded with status: ${res.status}`);
      return { success: false, error: `HTTP ${res.status}` };
    }

    try {
      const data = await res.json();
      if (data && data.success === false) {
        console.warn('[Google Drive Sync] Apps Script reported error:', data.error);
        return { success: false, error: data.error || 'Apps Script error' };
      }
      return {
        success: true,
        folderId: typeof data?.folderId === 'string' ? data.folderId : undefined,
        folderUrl: typeof data?.folderUrl === 'string' ? data.folderUrl : undefined,
      };
    } catch {
      // If webhook returned 200 non-JSON response, still treat HTTP 200 as success
      return { success: true };
    }
  } catch (err: any) {
    console.error('[Google Drive Sync Error]:', err?.message || err);
    return { success: false, error: err?.message || 'Failed to sync to Google Drive' };
  }
}
