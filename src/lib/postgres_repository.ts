import { EVENT_CONFIG, isIndividualRegistrationOpen } from './config';
import { getSupabaseAdminClient, isSupabaseConfigured } from './supabase';
import type {
  WaitlistEntry,
  SponsorInquiry,
  FeatureFlags,
  AuditLog,
  NotificationLog,
} from '@/types';

function getDefaultFlags(): FeatureFlags {
  return {
    registrationOpen: isIndividualRegistrationOpen(),
    prizePoolConfirmed: true,
    demoSandboxMode: false,
    announcementBanner: EVENT_CONFIG.notificationBar,
    registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
    leaderboardPublished: false,
  };
}

function mapWaitlistRow(data: any): WaitlistEntry {
  const prof = Array.isArray(data.profiles) ? data.profiles[0] : data.profiles;
  const step2Done =
    data.team_status === 'STEP2_VERIFIED' ||
    Boolean(prof?.meetup_rsvp_verified && prof?.aws_builder_center_url);

  const legacyFolderId =
    typeof data.motivation === 'string' && data.motivation.startsWith('gdrive_folder_id:')
      ? data.motivation.replace('gdrive_folder_id:', '')
      : undefined;
  const legacyFolderUrl =
    typeof data.portfolio_url === 'string' && data.portfolio_url.includes('drive.google.com')
      ? data.portfolio_url
      : undefined;

  const rawExp = data.previous_hackathon_experience || data.experience_level;
  const parsedExp: 'Yes' | 'No' | undefined =
    rawExp === 'Yes' || rawExp === 'No' ? rawExp : undefined;

  return {
    id: data.id,
    fullName: data.full_name,
    email: data.email,
    phone: data.phone,
    institution: data.institution,
    yearOfStudy: data.year_of_study,
    department: data.department,
    departmentAndCourse: data.department,
    previousHackathonExperience: parsedExp,
    preferredTrack: data.preferred_track,
    portfolioUrl: data.portfolio_url,
    meetupProfileUrl: prof?.meetup_profile_url || undefined,
    meetupRsvpVerified: Boolean(prof?.meetup_rsvp_verified),
    awsBuilderCenterUrl: prof?.aws_builder_center_url || undefined,
    awsBuilderId: prof?.aws_builder_center_url || undefined,
    step2Completed: step2Done,
    driveFolderId: data.drive_folder_id || legacyFolderId,
    driveFolderUrl: data.drive_folder_url || legacyFolderUrl,
    motivation: data.motivation,
    teamStatus: data.team_status,
    teamCode: data.team_code,
    experienceLevel: data.experience_level,
    tShirtSize: data.tshirt_size,
    status: data.status,
    createdAt: data.created_at,
  };
}

async function safeUpdateWaitlistRow(
  id: string,
  primaryFields: Record<string, any>,
  legacyFallbackFields?: Record<string, any>
) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return { data: null, error: new Error('Database not configured') };

  const res = await supabase
    .from('waitlist')
    .update(primaryFields)
    .eq('id', id)
    .select('*, profiles(meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url)')
    .single();

  if (res.error && legacyFallbackFields && /column .* does not exist|PGRST204/i.test(res.error.message)) {
    return await supabase
      .from('waitlist')
      .update(legacyFallbackFields)
      .eq('id', id)
      .select('*, profiles(meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url)')
      .single();
  }

  return res;
}

export const postgresDb = {
  isAvailable(): boolean {
    return isSupabaseConfigured();
  },

  async upsertProfile(profileData: {
    email: string;
    fullName: string;
    phone?: string;
    institution?: string;
    yearOfStudy?: string;
    department?: string;
    portfolioUrl?: string;
    meetupProfileUrl?: string;
    meetupRsvpVerified?: boolean;
    awsBuilderCenterUrl?: string;
  }) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) throw new Error('Supabase client not configured');

    const normEmail = profileData.email.trim().toLowerCase();
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id, phone, year_of_study, department, portfolio_url, meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url')
      .eq('email', normEmail)
      .maybeSingle();

    const { data, error } = await supabase
      .from('profiles')
      .upsert(
        {
          email: normEmail,
          full_name: profileData.fullName,
          phone: profileData.phone ?? existingProfile?.phone ?? null,
          institution: profileData.institution || 'Sathyabama Institute of Science and Technology',
          year_of_study: profileData.yearOfStudy ?? existingProfile?.year_of_study ?? null,
          department: profileData.department ?? existingProfile?.department ?? null,
          portfolio_url: profileData.portfolioUrl ?? existingProfile?.portfolio_url ?? null,
          meetup_profile_url: profileData.meetupProfileUrl ?? existingProfile?.meetup_profile_url ?? null,
          meetup_rsvp_verified: profileData.meetupRsvpVerified ?? existingProfile?.meetup_rsvp_verified ?? false,
          aws_builder_center_url: profileData.awsBuilderCenterUrl ?? existingProfile?.aws_builder_center_url ?? null,
        },
        { onConflict: 'email' }
      )
      .select()
      .single();

    if (error) throw new Error(`Failed to upsert profile: ${error.message}`);
    return data;
  },

  async getStudentWaitlist(email: string): Promise<WaitlistEntry | null> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return null;

    const norm = email.trim().toLowerCase();
    const { data, error } = await supabase
      .from('waitlist')
      .select('*, profiles(meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url)')
      .eq('email', norm)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      return mapWaitlistRow(data);
    }

    // Legacy fallback for any mixed-case email inserted directly in PostgreSQL
    if (!error && !data) {
      const escapedEmail = norm.replace(/[%_\\]/g, '\\$&');
      const { data: ilikeData, error: ilikeErr } = await supabase
        .from('waitlist')
        .select('*, profiles(meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url)')
        .ilike('email', escapedEmail)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!ilikeErr && ilikeData) {
        return mapWaitlistRow(ilikeData);
      }
    }

    return null;
  },

  async addWaitlistEntry(
    entry: Omit<WaitlistEntry, 'id' | 'createdAt'>
  ): Promise<{ success: boolean; entry?: WaitlistEntry; error?: string }> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { success: false, error: 'Database not configured' };

    const normEmail = entry.email.trim().toLowerCase();
    try {
      const profile = await this.upsertProfile({
        email: normEmail,
        fullName: entry.fullName.trim(),
        phone: entry.phone,
        institution: entry.institution || entry.college,
        yearOfStudy: entry.yearOfStudy,
        department: entry.department,
        meetupProfileUrl: entry.meetupProfileUrl,
        meetupRsvpVerified: entry.meetupRsvpVerified,
        awsBuilderCenterUrl: entry.awsBuilderCenterUrl,
      });

      const id = `w-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
      const baseRow = {
        id,
        profile_id: profile ? profile.id : null,
        full_name: entry.fullName.trim(),
        email: normEmail,
        phone: entry.phone?.trim() || null,
        institution: (entry.institution || entry.college || 'Sathyabama Institute of Science and Technology').trim(),
        year_of_study: entry.yearOfStudy,
        department: entry.department.trim(),
        preferred_track: entry.preferredTrack,
        team_status: entry.teamStatus || 'STEP1_DETAILS',
        experience_level: entry.experienceLevel || entry.previousHackathonExperience || 'No',
        status: 'pending',
        ip_address: entry.ipAddress || null,
        user_agent: entry.userAgent || null,
      };

      let insertRes = await supabase
        .from('waitlist')
        .insert({
          ...baseRow,
          previous_hackathon_experience: entry.previousHackathonExperience || null,
          drive_folder_id: entry.driveFolderId || null,
          drive_folder_url: entry.driveFolderUrl || null,
        })
        .select('*, profiles(meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url)')
        .single();

      if (insertRes.error && /column .* does not exist|PGRST204/i.test(insertRes.error.message)) {
        insertRes = await supabase
          .from('waitlist')
          .insert(baseRow)
          .select('*, profiles(meetup_profile_url, meetup_rsvp_verified, aws_builder_center_url)')
          .single();
      }

      if (insertRes.error || !insertRes.data) {
        return { success: false, error: insertRes.error?.message || 'Registration insert failed' };
      }

      return { success: true, entry: mapWaitlistRow(insertRes.data) };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to add waitlist entry' };
    }
  },

  async updateWaitlistStep1(
    email: string,
    updates: {
      fullName: string;
      phone: string;
      institution: string;
      yearOfStudy: string;
      department: string;
      departmentAndCourse: string;
      previousHackathonExperience: 'Yes' | 'No';
    }
  ): Promise<{ success: boolean; entry?: WaitlistEntry; error?: string }> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { success: false, error: 'Database not configured' };

    const normEmail = email.trim().toLowerCase();
    try {
      const existing = await this.getStudentWaitlist(normEmail);
      if (!existing) {
        return { success: false, error: 'Entry not found' };
      }

      await this.upsertProfile({
        email: normEmail,
        fullName: updates.fullName.trim(),
        phone: updates.phone.trim(),
        institution: updates.institution.trim(),
        yearOfStudy: updates.yearOfStudy.trim(),
        department: updates.departmentAndCourse.trim(),
      });

      const sharedFields = {
        full_name: updates.fullName.trim(),
        phone: updates.phone.trim(),
        institution: updates.institution.trim(),
        year_of_study: updates.yearOfStudy.trim(),
        department: updates.departmentAndCourse.trim(),
        experience_level: updates.previousHackathonExperience,
        team_status: 'STEP1_DETAILS',
      };

      const { data, error } = await safeUpdateWaitlistRow(
        existing.id,
        {
          ...sharedFields,
          previous_hackathon_experience: updates.previousHackathonExperience,
        },
        sharedFields
      );

      if (error || !data) {
        return { success: false, error: error?.message || 'Entry not found' };
      }

      return { success: true, entry: mapWaitlistRow(data) };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update registration details' };
    }
  },

  async updateWaitlistDriveMetadata(
    email: string,
    meta: { driveFolderId?: string; driveFolderUrl?: string }
  ): Promise<boolean> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return false;
    if (!meta.driveFolderId && !meta.driveFolderUrl) return true;

    const existing = await this.getStudentWaitlist(email);
    if (!existing) return false;

    const primaryFields: Record<string, any> = {};
    if (meta.driveFolderId) primaryFields.drive_folder_id = meta.driveFolderId;
    if (meta.driveFolderUrl) primaryFields.drive_folder_url = meta.driveFolderUrl;

    const fallbackFields: Record<string, any> = {};
    if (meta.driveFolderUrl) fallbackFields.portfolio_url = meta.driveFolderUrl;
    if (meta.driveFolderId) fallbackFields.motivation = `gdrive_folder_id:${meta.driveFolderId}`;

    const { error } = await safeUpdateWaitlistRow(existing.id, primaryFields, fallbackFields);
    return !error;
  },

  async completeWaitlistStep2(
    email: string,
    step2: {
      meetupProfileUrl: string;
      awsBuilderId: string;
      driveFolderId?: string;
      driveFolderUrl?: string;
    }
  ): Promise<{ success: boolean; entry?: WaitlistEntry; error?: string }> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { success: false, error: 'Database not configured' };

    const normEmail = email.trim().toLowerCase();
    try {
      const existing = await this.getStudentWaitlist(normEmail);
      if (!existing) {
        return { success: false, error: 'Registration entry not found' };
      }

      await this.upsertProfile({
        email: normEmail,
        fullName: existing.fullName || normEmail,
        meetupProfileUrl: step2.meetupProfileUrl.trim(),
        meetupRsvpVerified: true,
        awsBuilderCenterUrl: step2.awsBuilderId.trim(),
      });

      const primaryFields: Record<string, any> = {
        team_status: 'STEP2_VERIFIED',
      };
      if (step2.driveFolderUrl) primaryFields.drive_folder_url = step2.driveFolderUrl;
      if (step2.driveFolderId) primaryFields.drive_folder_id = step2.driveFolderId;

      const fallbackFields: Record<string, any> = {
        team_status: 'STEP2_VERIFIED',
      };
      if (step2.driveFolderUrl) fallbackFields.portfolio_url = step2.driveFolderUrl;
      if (step2.driveFolderId) fallbackFields.motivation = `gdrive_folder_id:${step2.driveFolderId}`;

      const { data, error } = await safeUpdateWaitlistRow(existing.id, primaryFields, fallbackFields);
      if (error || !data) {
        return { success: false, error: error?.message || 'Registration entry not found' };
      }

      return { success: true, entry: mapWaitlistRow(data) };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to complete verification step' };
    }
  },

  async getSponsors(): Promise<SponsorInquiry[]> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('sponsors')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Sponsors fetch error: ${error.message}`);
    return (data || []).map((s: any) => ({
      id: s.id,
      companyName: s.company_name,
      contactPerson: s.contact_person,
      contactEmail: s.contact_email,
      contactPhone: s.contact_phone,
      interestedTier: s.interested_tier,
      customRequirements: s.custom_requirements,
      status: s.status,
      createdAt: s.created_at,
    }));
  },

  async addSponsorInquiry(
    inquiry: Omit<SponsorInquiry, 'id' | 'status' | 'createdAt'>
  ): Promise<SponsorInquiry> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) throw new Error('Database not configured');

    const id = `sp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const { data, error } = await supabase
      .from('sponsors')
      .insert({
        id,
        company_name: inquiry.companyName,
        contact_person: inquiry.contactPerson,
        contact_email: inquiry.contactEmail,
        contact_phone: inquiry.contactPhone || null,
        interested_tier: inquiry.interestedTier,
        custom_requirements: inquiry.customRequirements || null,
        status: 'new',
      })
      .select()
      .single();

    if (error) throw new Error(`Failed to add sponsor inquiry: ${error.message}`);
    return {
      id: data.id,
      companyName: data.company_name,
      contactPerson: data.contact_person,
      contactEmail: data.contact_email,
      contactPhone: data.contact_phone,
      interestedTier: data.interested_tier,
      customRequirements: data.custom_requirements,
      status: data.status,
      createdAt: data.created_at,
    };
  },

  async getFeatureFlags(): Promise<FeatureFlags> {
    const defaults = getDefaultFlags();
    const supabase = getSupabaseAdminClient();
    if (!supabase) return defaults;

    const { data: rows, error } = await supabase
      .from('feature_flags')
      .select('*')
      .in('id', ['global', 'leaderboard_published']);

    const data = rows?.find((r: any) => r.id === 'global');
    const lbRow = rows?.find((r: any) => r.id === 'leaderboard_published');

    if (error || !data) return defaults;

    return {
      registrationOpen: Boolean(data.registration_open),
      prizePoolConfirmed: Boolean(data.prize_pool_confirmed),
      demoSandboxMode: Boolean(data.demo_sandbox_mode),
      announcementBanner: data.announcement_banner || defaults.announcementBanner,
      registrationDeadline: data.registration_deadline || defaults.registrationDeadline,
      leaderboardPublished: lbRow ? Boolean(lbRow.registration_open) : defaults.leaderboardPublished,
    };
  },

  async addAuditLog(organizerName: string, action: string, details: string): Promise<AuditLog> {
    const supabase = getSupabaseAdminClient();
    const id = `log-${Date.now()}`;
    const timestamp = new Date().toISOString();
    if (supabase) {
      await supabase.from('audit_logs').insert({
        id,
        timestamp,
        organizer_name: organizerName,
        action,
        details,
      });
    }
    return { id, timestamp, organizerName, action, details };
  },

  async addNotificationLog(log: Omit<NotificationLog, 'id' | 'timestamp'>): Promise<NotificationLog> {
    const supabase = getSupabaseAdminClient();
    const id = `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const timestamp = new Date().toISOString();
    if (supabase) {
      await supabase.from('notification_logs').insert({
        id,
        recipient: log.to,
        subject: log.subject,
        template: log.template,
        status: log.status,
        message_id: log.messageId || null,
        attempts: log.attempts,
        idempotency_key: log.idempotencyKey || null,
        error: log.error || null,
        timestamp,
      });
    }
    return { ...log, id, timestamp };
  },

  async getNotificationByIdempotencyKey(key: string): Promise<NotificationLog | undefined> {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return undefined;

    const { data, error } = await supabase
      .from('notification_logs')
      .select('*')
      .eq('idempotency_key', key)
      .order('timestamp', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error || !data) return undefined;
    return {
      id: data.id,
      to: data.recipient,
      subject: data.subject,
      template: data.template,
      status: data.status,
      messageId: data.message_id || undefined,
      attempts: data.attempts,
      idempotencyKey: data.idempotency_key || undefined,
      error: data.error || undefined,
      timestamp: data.timestamp,
    };
  },
};
