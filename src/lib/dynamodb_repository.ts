import crypto from 'crypto';
import {
  DynamoDBClient,
  GetItemCommand,
  PutItemCommand,
  UpdateItemCommand,
  QueryCommand,
  DescribeTableCommand,
} from '@aws-sdk/client-dynamodb';
import { EVENT_CONFIG, isIndividualRegistrationOpen } from './config';
import type {
  WaitlistEntry,
  SponsorInquiry,
  FeatureFlags,
  AuditLog,
  NotificationLog,
} from '@/types';

const DDB_REGION = process.env.AWS_REGION || process.env.AWS_SES_REGION || 'ap-south-1';

let ddbClientInstance: DynamoDBClient | null = null;

function getTableName(): string {
  return (process.env.KAIROS_DDB_TABLE || '').trim();
}

function getDdbClient(): DynamoDBClient | null {
  const tableName = getTableName();
  if (!tableName) return null;
  if (!ddbClientInstance) {
    ddbClientInstance = new DynamoDBClient({ region: DDB_REGION });
  }
  return ddbClientInstance;
}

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

function parseJsonPayload<T>(raw?: string): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export const dynamodbDb = {
  isAvailable(): boolean {
    return Boolean(getTableName());
  },

  async healthCheck(): Promise<boolean> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return false;
    await client.send(new DescribeTableCommand({ TableName: tableName }));
    return true;
  },

  async getStudentWaitlist(email: string): Promise<WaitlistEntry | null> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return null;

    const normEmail = email.trim().toLowerCase();
    const res = await client.send(
      new GetItemCommand({
        TableName: tableName,
        Key: {
          PK: { S: 'WAITLIST' },
          SK: { S: `EMAIL#${normEmail}` },
        },
        ConsistentRead: true,
      })
    );
    return parseJsonPayload<WaitlistEntry>(res.Item?.payload?.S);
  },

  async getWaitlist(): Promise<WaitlistEntry[]> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return [];

    const items: WaitlistEntry[] = [];
    let lastKey: Record<string, any> | undefined;

    do {
      const res = await client.send(
        new QueryCommand({
          TableName: tableName,
          KeyConditionExpression: 'PK = :pk',
          ExpressionAttributeValues: { ':pk': { S: 'WAITLIST' } },
          ExclusiveStartKey: lastKey,
        })
      );
      for (const item of res.Items || []) {
        const parsed = parseJsonPayload<WaitlistEntry>(item.payload?.S);
        if (parsed) items.push(parsed);
      }
      lastKey = res.LastEvaluatedKey;
    } while (lastKey);

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  async addWaitlistEntry(
    entry: Omit<WaitlistEntry, 'id' | 'createdAt'>
  ): Promise<{ success: boolean; entry?: WaitlistEntry; error?: string }> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) {
      return { success: false, error: 'DynamoDB table is not configured.' };
    }

    const normalizedEmail = entry.email.trim().toLowerCase();
    const newEntry: WaitlistEntry = {
      ...entry,
      id: `w-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      email: normalizedEmail,
      createdAt: new Date().toISOString(),
    };

    try {
      await client.send(
        new PutItemCommand({
          TableName: tableName,
          Item: {
            PK: { S: 'WAITLIST' },
            SK: { S: `EMAIL#${normalizedEmail}` },
            id: { S: newEntry.id },
            createdAt: { S: newEntry.createdAt },
            payload: { S: JSON.stringify(newEntry) },
          },
          ConditionExpression: 'attribute_not_exists(PK)',
        })
      );
      return { success: true, entry: newEntry };
    } catch (err: any) {
      if (err?.name === 'ConditionalCheckFailedException') {
        return {
          success: false,
          error: 'This email address has already submitted interest for KAIROS 2027.',
        };
      }
      console.error('[DynamoDB addWaitlistEntry Error]:', err);
      return { success: false, error: err?.message || 'Failed to add waitlist entry.' };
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
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) {
      return { success: false, error: 'DynamoDB table is not configured.' };
    }

    const normEmail = email.trim().toLowerCase();
    const existing = await this.getStudentWaitlist(normEmail);
    if (!existing) {
      return { success: false, error: 'Registration entry not found.' };
    }

    const updated: WaitlistEntry = {
      ...existing,
      fullName: updates.fullName.trim(),
      phone: updates.phone.trim(),
      institution: updates.institution.trim(),
      college: updates.institution.trim(),
      yearOfStudy: updates.yearOfStudy.trim(),
      department: updates.departmentAndCourse.trim(),
      departmentAndCourse: updates.departmentAndCourse.trim(),
      previousHackathonExperience: updates.previousHackathonExperience,
      experienceLevel: updates.previousHackathonExperience,
      teamStatus: 'STEP1_DETAILS',
    };

    await client.send(
      new PutItemCommand({
        TableName: tableName,
        Item: {
          PK: { S: 'WAITLIST' },
          SK: { S: `EMAIL#${normEmail}` },
          id: { S: updated.id },
          createdAt: { S: updated.createdAt },
          payload: { S: JSON.stringify(updated) },
        },
      })
    );

    return { success: true, entry: updated };
  },

  async updateWaitlistDriveMetadata(
    email: string,
    meta: { driveFolderId?: string; driveFolderUrl?: string }
  ): Promise<boolean> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return false;

    const normEmail = email.trim().toLowerCase();
    const existing = await this.getStudentWaitlist(normEmail);
    if (!existing) return false;

    const updated: WaitlistEntry = {
      ...existing,
      ...(meta.driveFolderId ? { driveFolderId: meta.driveFolderId } : {}),
      ...(meta.driveFolderUrl ? { driveFolderUrl: meta.driveFolderUrl } : {}),
    };

    await client.send(
      new PutItemCommand({
        TableName: tableName,
        Item: {
          PK: { S: 'WAITLIST' },
          SK: { S: `EMAIL#${normEmail}` },
          id: { S: updated.id },
          createdAt: { S: updated.createdAt },
          payload: { S: JSON.stringify(updated) },
        },
      })
    );
    return true;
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
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) {
      return { success: false, error: 'DynamoDB table is not configured.' };
    }

    const normEmail = email.trim().toLowerCase();
    const existing = await this.getStudentWaitlist(normEmail);
    if (!existing) {
      return { success: false, error: 'Registration entry not found.' };
    }

    const updated: WaitlistEntry = {
      ...existing,
      meetupProfileUrl: step2.meetupProfileUrl.trim(),
      meetupRsvpVerified: true,
      awsBuilderCenterUrl: step2.awsBuilderId.trim(),
      awsBuilderId: step2.awsBuilderId.trim(),
      step2Completed: true,
      step2CompletedAt: new Date().toISOString(),
      teamStatus: 'STEP2_VERIFIED',
      ...(step2.driveFolderId ? { driveFolderId: step2.driveFolderId } : {}),
      ...(step2.driveFolderUrl ? { driveFolderUrl: step2.driveFolderUrl } : {}),
    };

    await client.send(
      new PutItemCommand({
        TableName: tableName,
        Item: {
          PK: { S: 'WAITLIST' },
          SK: { S: `EMAIL#${normEmail}` },
          id: { S: updated.id },
          createdAt: { S: updated.createdAt },
          payload: { S: JSON.stringify(updated) },
        },
      })
    );

    return { success: true, entry: updated };
  },

  async getSponsors(): Promise<SponsorInquiry[]> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return [];

    const res = await client.send(
      new QueryCommand({
        TableName: tableName,
        KeyConditionExpression: 'PK = :pk',
        ExpressionAttributeValues: { ':pk': { S: 'SPONSOR' } },
        ScanIndexForward: false,
      })
    );
    return (res.Items || [])
      .map((item) => parseJsonPayload<SponsorInquiry>(item.payload?.S))
      .filter((s): s is SponsorInquiry => Boolean(s));
  },

  async addSponsorInquiry(
    inquiry: Omit<SponsorInquiry, 'id' | 'status' | 'createdAt'>
  ): Promise<SponsorInquiry> {
    const client = getDdbClient();
    const tableName = getTableName();
    const newSponsor: SponsorInquiry = {
      ...inquiry,
      id: `sp-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    if (client && tableName) {
      await client.send(
        new PutItemCommand({
          TableName: tableName,
          Item: {
            PK: { S: 'SPONSOR' },
            SK: { S: `${newSponsor.createdAt}#${newSponsor.id}` },
            payload: { S: JSON.stringify(newSponsor) },
          },
        })
      );
    }

    return newSponsor;
  },

  async getFeatureFlags(): Promise<FeatureFlags> {
    const defaults = getDefaultFlags();
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return defaults;

    try {
      const res = await client.send(
        new GetItemCommand({
          TableName: tableName,
          Key: {
            PK: { S: 'FLAGS' },
            SK: { S: 'GLOBAL' },
          },
        })
      );
      const parsed = parseJsonPayload<Partial<FeatureFlags>>(res.Item?.payload?.S);
      return parsed ? { ...defaults, ...parsed } : defaults;
    } catch {
      return defaults;
    }
  },

  async addAuditLog(organizerName: string, action: string, details: string): Promise<AuditLog> {
    const entry: AuditLog = {
      id: `log-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      timestamp: new Date().toISOString(),
      organizerName,
      action,
      details,
    };

    const client = getDdbClient();
    const tableName = getTableName();
    if (client && tableName) {
      await client
        .send(
          new PutItemCommand({
            TableName: tableName,
            Item: {
              PK: { S: 'AUDIT' },
              SK: { S: `${entry.timestamp}#${entry.id}` },
              payload: { S: JSON.stringify(entry) },
            },
          })
        )
        .catch(() => {});
    }

    return entry;
  },

  async addNotificationLog(log: Omit<NotificationLog, 'id' | 'timestamp'>): Promise<NotificationLog> {
    const newLog: NotificationLog = {
      ...log,
      id: `notif-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      timestamp: new Date().toISOString(),
    };

    const client = getDdbClient();
    const tableName = getTableName();
    if (client && tableName) {
      await client
        .send(
          new PutItemCommand({
            TableName: tableName,
            Item: {
              PK: { S: 'NOTIF' },
              SK: { S: `${newLog.timestamp}#${newLog.id}` },
              payload: { S: JSON.stringify(newLog) },
            },
          })
        )
        .catch(() => {});

      if (newLog.idempotencyKey) {
        await client
          .send(
            new PutItemCommand({
              TableName: tableName,
              Item: {
                PK: { S: 'NOTIF_IDEMP' },
                SK: { S: newLog.idempotencyKey },
                payload: { S: JSON.stringify(newLog) },
              },
            })
          )
          .catch(() => {});
      }
    }

    return newLog;
  },

  async getNotificationByIdempotencyKey(key: string): Promise<NotificationLog | undefined> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName || !key) return undefined;

    try {
      const res = await client.send(
        new GetItemCommand({
          TableName: tableName,
          Key: {
            PK: { S: 'NOTIF_IDEMP' },
            SK: { S: key },
          },
        })
      );
      return parseJsonPayload<NotificationLog>(res.Item?.payload?.S) || undefined;
    } catch {
      return undefined;
    }
  },

  async incrementRateLimit(
    key: string,
    limit: number,
    windowMs: number
  ): Promise<{ allowed: boolean; remaining: number; resetAt: number; limit: number } | null> {
    const client = getDdbClient();
    const tableName = getTableName();
    if (!client || !tableName) return null;

    const now = Date.now();
    const safeWindowMs = Math.max(1000, windowMs);
    const windowIndex = Math.floor(now / safeWindowMs);
    const resetAt = (windowIndex + 1) * safeWindowMs;
    const ttlSeconds = Math.ceil(resetAt / 1000) + 60;

    try {
      const res = await client.send(
        new UpdateItemCommand({
          TableName: tableName,
          Key: {
            PK: { S: 'RATELIMIT' },
            SK: { S: `${key}#${windowIndex}` },
          },
          UpdateExpression: 'ADD #count :inc SET #ttl = if_not_exists(#ttl, :ttl)',
          ExpressionAttributeNames: {
            '#count': 'count',
            '#ttl': 'ttl',
          },
          ExpressionAttributeValues: {
            ':inc': { N: '1' },
            ':ttl': { N: String(ttlSeconds) },
          },
          ReturnValues: 'UPDATED_NEW',
        })
      );
      const count = Number(res.Attributes?.count?.N || '1');
      return {
        allowed: count <= limit,
        remaining: Math.max(0, limit - count),
        resetAt,
        limit,
      };
    } catch {
      return null;
    }
  },
};
