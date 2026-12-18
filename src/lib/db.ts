import fs from 'fs';
import path from 'path';
import { EVENT_CONFIG, isIndividualRegistrationOpen } from './config';
import { postgresDb } from './postgres_repository';
import { dynamodbDb } from './dynamodb_repository';
import type {
  WaitlistEntry,
  SponsorInquiry,
  FeatureFlags,
  AuditLog,
  NotificationLog,
} from '@/types';

const DATA_DIR = process.env.KAIROS_DATA_DIR?.trim()
  ? path.resolve(process.env.KAIROS_DATA_DIR.trim())
  : process.env.AWS_LAMBDA_FUNCTION_NAME
  ? '/tmp/kairos-data'
  : path.join(process.cwd(), 'data');
const JSON_FILE = path.join(DATA_DIR, 'kairos_store.json');

interface StoreSchema {
  waitlist: WaitlistEntry[];
  sponsors: SponsorInquiry[];
  featureFlags: FeatureFlags;
  auditLogs: AuditLog[];
  notificationLogs: NotificationLog[];
}

function getDefaultFeatureFlags(): FeatureFlags {
  return {
    registrationOpen: isIndividualRegistrationOpen(),
    prizePoolConfirmed: true,
    demoSandboxMode: false,
    announcementBanner: EVENT_CONFIG.notificationBar,
    registrationDeadline: EVENT_CONFIG.dates.onlineRoundDeadline,
    leaderboardPublished: false,
  };
}

function createDefaultStore(): StoreSchema {
  return {
    waitlist: [],
    sponsors: [],
    featureFlags: getDefaultFeatureFlags(),
    auditLogs: [
      {
        id: 'log-1',
        timestamp: '2026-12-05T00:00:00.000Z',
        organizerName: 'System Bootstrap',
        action: 'INIT_STORE',
        details: 'Initialized KAIROS 2027 datastore.',
      },
    ],
    notificationLogs: [],
  };
}

let cachedStore: StoreSchema | null = null;
let lastMtimeMs = 0;
let writeQueue: Promise<void> = Promise.resolve();

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(JSON_FILE)) {
    fs.writeFileSync(JSON_FILE, JSON.stringify(createDefaultStore(), null, 2), 'utf-8');
  }
}

function readStore(): StoreSchema {
  try {
    ensureDataDir();
    if (fs.existsSync(JSON_FILE)) {
      const stat = fs.statSync(JSON_FILE);
      if (cachedStore && stat.mtimeMs === lastMtimeMs) {
        return cachedStore;
      }
      lastMtimeMs = stat.mtimeMs;
      const raw = fs.readFileSync(JSON_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      const defaults = createDefaultStore();
      const store: StoreSchema = {
        waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : defaults.waitlist,
        sponsors: Array.isArray(parsed.sponsors) ? parsed.sponsors : defaults.sponsors,
        featureFlags: {
          ...defaults.featureFlags,
          ...(parsed.featureFlags || {}),
        },
        auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : defaults.auditLogs,
        notificationLogs: Array.isArray(parsed.notificationLogs)
          ? parsed.notificationLogs
          : defaults.notificationLogs,
      };
      cachedStore = store;
      return store;
    }
  } catch (err) {
    if (cachedStore) return cachedStore;
    console.error('[DB] Read error, falling back to default store:', err);
  }

  const fallback = createDefaultStore();
  cachedStore = fallback;
  return fallback;
}

function writeStore(data: StoreSchema) {
  cachedStore = data;

  writeQueue = writeQueue.then(async () => {
    try {
      ensureDataDir();
      const tmpFile = `${JSON_FILE}.${Date.now()}-${Math.random().toString(36).substring(2, 6)}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
      fs.renameSync(tmpFile, JSON_FILE);
      if (fs.existsSync(JSON_FILE)) {
        lastMtimeMs = fs.statSync(JSON_FILE).mtimeMs;
      }
    } catch (err) {
      console.error('[DB] Concurrent write error:', err);
    }
  });
}

const jsonDb = {
  getWaitlist(): WaitlistEntry[] {
    const store = readStore();
    return [...store.waitlist].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  getStudentWaitlist(email: string): WaitlistEntry | null {
    const store = readStore();
    const norm = email.trim().toLowerCase();
    return store.waitlist.find((w) => w.email.trim().toLowerCase() === norm) || null;
  },

  addWaitlistEntry(
    entry: Omit<WaitlistEntry, 'id' | 'createdAt'>
  ): { success: boolean; entry?: WaitlistEntry; error?: string } {
    const store = readStore();
    const normalizedEmail = entry.email.trim().toLowerCase();

    const existing = store.waitlist.find(
      (w) => w.email.trim().toLowerCase() === normalizedEmail
    );
    if (existing) {
      return {
        success: false,
        error: 'This email address has already submitted interest for KAIROS 2027.',
      };
    }

    const newEntry: WaitlistEntry = {
      ...entry,
      id: `w-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      email: normalizedEmail,
      createdAt: new Date().toISOString(),
    };

    store.waitlist.push(newEntry);
    writeStore(store);
    return { success: true, entry: newEntry };
  },

  updateWaitlistStep1(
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
  ): { success: boolean; entry?: WaitlistEntry; error?: string } {
    const store = readStore();
    const normEmail = email.trim().toLowerCase();
    const entry = store.waitlist.find((w) => w.email.trim().toLowerCase() === normEmail);
    if (!entry) {
      return { success: false, error: 'Registration entry not found.' };
    }

    entry.fullName = updates.fullName.trim();
    entry.phone = updates.phone.trim();
    entry.institution = updates.institution.trim();
    entry.college = updates.institution.trim();
    entry.yearOfStudy = updates.yearOfStudy.trim();
    entry.department = updates.departmentAndCourse.trim();
    entry.departmentAndCourse = updates.departmentAndCourse.trim();
    entry.previousHackathonExperience = updates.previousHackathonExperience;
    entry.experienceLevel = updates.previousHackathonExperience;
    entry.teamStatus = 'STEP1_DETAILS';

    writeStore(store);
    return { success: true, entry };
  },

  updateWaitlistDriveMetadata(
    email: string,
    meta: { driveFolderId?: string; driveFolderUrl?: string }
  ): boolean {
    const store = readStore();
    const normEmail = email.trim().toLowerCase();
    const entry = store.waitlist.find((w) => w.email.trim().toLowerCase() === normEmail);
    if (!entry) return false;
    if (meta.driveFolderId) entry.driveFolderId = meta.driveFolderId;
    if (meta.driveFolderUrl) entry.driveFolderUrl = meta.driveFolderUrl;
    writeStore(store);
    return true;
  },

  completeWaitlistStep2(
    email: string,
    step2: {
      meetupProfileUrl: string;
      awsBuilderId: string;
      driveFolderId?: string;
      driveFolderUrl?: string;
    }
  ): { success: boolean; entry?: WaitlistEntry; error?: string } {
    const store = readStore();
    const normEmail = email.trim().toLowerCase();
    const entry = store.waitlist.find((w) => w.email.trim().toLowerCase() === normEmail);
    if (!entry) {
      return { success: false, error: 'Registration entry not found.' };
    }

    entry.meetupProfileUrl = step2.meetupProfileUrl.trim();
    entry.meetupRsvpVerified = true;
    entry.awsBuilderCenterUrl = step2.awsBuilderId.trim();
    entry.awsBuilderId = step2.awsBuilderId.trim();
    entry.step2Completed = true;
    entry.step2CompletedAt = new Date().toISOString();
    entry.teamStatus = 'STEP2_VERIFIED';
    if (step2.driveFolderId) entry.driveFolderId = step2.driveFolderId;
    if (step2.driveFolderUrl) entry.driveFolderUrl = step2.driveFolderUrl;

    writeStore(store);
    return { success: true, entry };
  },

  getSponsors(): SponsorInquiry[] {
    const store = readStore();
    return [...store.sponsors].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  addSponsorInquiry(
    inquiry: Omit<SponsorInquiry, 'id' | 'status' | 'createdAt'>
  ): SponsorInquiry {
    const store = readStore();
    const newSponsor: SponsorInquiry = {
      ...inquiry,
      id: `sp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    store.sponsors.push(newSponsor);
    writeStore(store);
    return newSponsor;
  },

  getFeatureFlags(): FeatureFlags {
    return readStore().featureFlags;
  },

  addAuditLog(organizerName: string, action: string, details: string): AuditLog {
    const store = readStore();
    const entry: AuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      organizerName,
      action,
      details,
    };
    store.auditLogs.unshift(entry);
    if (store.auditLogs.length > 500) {
      store.auditLogs = store.auditLogs.slice(0, 500);
    }
    writeStore(store);
    return entry;
  },

  addNotificationLog(log: Omit<NotificationLog, 'id' | 'timestamp'>): NotificationLog {
    const store = readStore();
    const newLog: NotificationLog = {
      ...log,
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    store.notificationLogs.unshift(newLog);
    if (store.notificationLogs.length > 1000) {
      store.notificationLogs = store.notificationLogs.slice(0, 1000);
    }
    writeStore(store);
    return newLog;
  },

  getNotificationByIdempotencyKey(key: string): NotificationLog | undefined {
    const store = readStore();
    return store.notificationLogs.find((l) => l.idempotencyKey === key);
  },
};

export function getDbDriver(): 'json' | 'supabase' | 'dynamodb' {
  const explicitDriver = (process.env.KAIROS_DB_DRIVER || process.env.DB_DRIVER)?.toLowerCase();
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd) {
    if (explicitDriver === 'json') {
      return 'json';
    }
    if (explicitDriver === 'dynamodb') {
      return dynamodbDb.isAvailable() ? 'dynamodb' : 'json';
    }
    if (postgresDb.isAvailable()) {
      return 'supabase';
    }
    if (dynamodbDb.isAvailable()) {
      return 'dynamodb';
    }
    console.warn(
      '[DB RESILIENCE] Supabase & DynamoDB are unconfigured in production; using fail-safe storage with Google Sheets sync.'
    );
    return 'json';
  }

  if (explicitDriver === 'supabase' && postgresDb.isAvailable()) {
    return 'supabase';
  }
  if (explicitDriver === 'dynamodb' && dynamodbDb.isAvailable()) {
    return 'dynamodb';
  }

  return 'json';
}

export function assertJsonAllowed(): void {
  if (process.env.NODE_ENV === 'production' && (postgresDb.isAvailable() || dynamodbDb.isAvailable())) {
    throw new Error('[DB FATAL] JSON store operations are forbidden in production when Supabase or DynamoDB is active.');
  }
}

export const db = {
  async getStudentWaitlist(email: string): Promise<WaitlistEntry | null> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.getStudentWaitlist(email);
    if (driver === 'dynamodb') return await dynamodbDb.getStudentWaitlist(email);
    assertJsonAllowed();
    return jsonDb.getStudentWaitlist(email);
  },

  async getWaitlist(): Promise<WaitlistEntry[]> {
    const driver = getDbDriver();
    if (driver === 'supabase') {
      const supabase = (await import('./supabase')).getSupabaseAdminClient();
      if (!supabase) return [];
      const { data } = await supabase
        .from('waitlist')
        .select('*')
        .order('created_at', { ascending: false });
      return (data || []).map((row: any) => ({
        id: row.id,
        fullName: row.full_name,
        email: row.email,
        phone: row.phone,
        institution: row.institution,
        yearOfStudy: row.year_of_study,
        department: row.department,
        preferredTrack: row.preferred_track,
        status: row.status,
        createdAt: row.created_at,
      }));
    }
    if (driver === 'dynamodb') return await dynamodbDb.getWaitlist();
    assertJsonAllowed();
    return jsonDb.getWaitlist();
  },

  async addWaitlistEntry(
    entry: Omit<WaitlistEntry, 'id' | 'createdAt'>
  ): Promise<{ success: boolean; entry?: WaitlistEntry; error?: string }> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.addWaitlistEntry(entry);
    if (driver === 'dynamodb') return await dynamodbDb.addWaitlistEntry(entry);
    assertJsonAllowed();
    return jsonDb.addWaitlistEntry(entry);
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
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.updateWaitlistStep1(email, updates);
    if (driver === 'dynamodb') return await dynamodbDb.updateWaitlistStep1(email, updates);
    assertJsonAllowed();
    return jsonDb.updateWaitlistStep1(email, updates);
  },

  async updateWaitlistDriveMetadata(
    email: string,
    meta: { driveFolderId?: string; driveFolderUrl?: string }
  ): Promise<boolean> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.updateWaitlistDriveMetadata(email, meta);
    if (driver === 'dynamodb') return await dynamodbDb.updateWaitlistDriveMetadata(email, meta);
    assertJsonAllowed();
    return jsonDb.updateWaitlistDriveMetadata(email, meta);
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
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.completeWaitlistStep2(email, step2);
    if (driver === 'dynamodb') return await dynamodbDb.completeWaitlistStep2(email, step2);
    assertJsonAllowed();
    return jsonDb.completeWaitlistStep2(email, step2);
  },

  async getSponsors(): Promise<SponsorInquiry[]> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.getSponsors();
    if (driver === 'dynamodb') return await dynamodbDb.getSponsors();
    assertJsonAllowed();
    return jsonDb.getSponsors();
  },

  async addSponsorInquiry(
    inquiry: Omit<SponsorInquiry, 'id' | 'status' | 'createdAt'>
  ): Promise<SponsorInquiry> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.addSponsorInquiry(inquiry);
    if (driver === 'dynamodb') return await dynamodbDb.addSponsorInquiry(inquiry);
    assertJsonAllowed();
    return jsonDb.addSponsorInquiry(inquiry);
  },

  async getFeatureFlags(): Promise<FeatureFlags> {
    try {
      const driver = getDbDriver();
      if (driver === 'supabase') return await postgresDb.getFeatureFlags();
      if (driver === 'dynamodb') return await dynamodbDb.getFeatureFlags();
      assertJsonAllowed();
      return jsonDb.getFeatureFlags();
    } catch {
      return getDefaultFeatureFlags();
    }
  },

  async addAuditLog(organizerName: string, action: string, details: string): Promise<AuditLog> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.addAuditLog(organizerName, action, details);
    if (driver === 'dynamodb') return await dynamodbDb.addAuditLog(organizerName, action, details);
    assertJsonAllowed();
    return jsonDb.addAuditLog(organizerName, action, details);
  },

  async addNotificationLog(log: Omit<NotificationLog, 'id' | 'timestamp'>): Promise<NotificationLog> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.addNotificationLog(log);
    if (driver === 'dynamodb') return await dynamodbDb.addNotificationLog(log);
    assertJsonAllowed();
    return jsonDb.addNotificationLog(log);
  },

  async getNotificationByIdempotencyKey(key: string): Promise<NotificationLog | undefined> {
    const driver = getDbDriver();
    if (driver === 'supabase') return await postgresDb.getNotificationByIdempotencyKey(key);
    if (driver === 'dynamodb') return await dynamodbDb.getNotificationByIdempotencyKey(key);
    assertJsonAllowed();
    return jsonDb.getNotificationByIdempotencyKey(key);
  },

  pg: postgresDb,
  ddb: dynamodbDb,
  getDriver(): 'json' | 'supabase' | 'dynamodb' {
    return getDbDriver();
  },
};

export { postgresDb, dynamodbDb, jsonDb };
