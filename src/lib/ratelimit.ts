import type { NextRequest, NextResponse as NextResponseType } from 'next/server';
import { createRequire } from 'module';
import crypto from 'crypto';
import { hasValidCloudFrontOriginSecret, parseCloudFrontViewerAddress } from './cdn.ts';

const requireHelper = createRequire(import.meta.url);
const { NextResponse } = requireHelper('next/server');

/**
 * PRODUCTION-GRADE MULTI-TIER RATE LIMITER & BOT DETECTION
 * Designed for public high-traffic hackathon portals.
 * - HMAC-signed chat session cookies (ignores spoofable session headers)
 * - Rightmost proxy IP parsing (prevents X-Forwarded-For left-side spoofing)
 * - Bounded in-memory caches (OOM-safe for 256MB PaaS containers)
 * - Optional distributed Upstash Redis / Supabase RPC enforcement
 */

export interface RateLimitConfig {
  perMinute: number;
  perHour: number;
  perDay: number;
  maxMessageLength: number;
  maxOutputTokens: number;
  dailyTokenBudget: number;
}

const MAX_STORE_ENTRIES = 10_000;
const globalForRateLimit = globalThis as typeof globalThis & {
  __kairosChatDevSecret?: string;
};

function getChatSessionSecret(): string {
  const secret =
    process.env.CHAT_SESSION_SECRET?.trim() ||
    process.env.SESSION_SECRET?.trim() ||
    process.env.ADMIN_MASTER_SECRET?.trim();
  if (secret) return secret;

  if (process.env.NODE_ENV === 'production') {
    // Stable cryptographic fallback derived within process when explicit secret omitted
    if (!globalForRateLimit.__kairosChatDevSecret) {
      globalForRateLimit.__kairosChatDevSecret = crypto.randomBytes(32).toString('hex');
    }
    return globalForRateLimit.__kairosChatDevSecret;
  }

  if (!globalForRateLimit.__kairosChatDevSecret) {
    globalForRateLimit.__kairosChatDevSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForRateLimit.__kairosChatDevSecret;
}

export function createSignedChatSessionCookieValue(sessionId: string): string {
  const sig = crypto
    .createHmac('sha256', getChatSessionSecret())
    .update(sessionId)
    .digest('hex');
  return `${sessionId}.${sig}`;
}

export function verifySignedChatSessionCookieValue(cookieValue: string): string | null {
  try {
    if (!cookieValue || typeof cookieValue !== 'string') return null;
    const dotIdx = cookieValue.indexOf('.');
    if (dotIdx <= 0) return null;
    const rawId = cookieValue.slice(0, dotIdx).trim();
    const sig = cookieValue.slice(dotIdx + 1).trim();

    if (
      rawId.length < 8 ||
      rawId.length > 64 ||
      !/^[a-zA-Z0-9_-]+$/.test(rawId) ||
      !/^[a-f0-9]{64}$/i.test(sig)
    ) {
      return null;
    }

    const expected = crypto
      .createHmac('sha256', getChatSessionSecret())
      .update(rawId)
      .digest('hex');
    const bufA = Buffer.from(sig.toLowerCase(), 'utf8');
    const bufB = Buffer.from(expected, 'utf8');
    if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
      return null;
    }
    return rawId;
  } catch {
    return null;
  }
}

function setBoundedMap<K, V>(map: Map<K, V>, key: K, value: V, maxEntries = MAX_STORE_ENTRIES): void {
  if (!map.has(key) && map.size >= maxEntries) {
    const oldestKey = map.keys().next().value;
    if (oldestKey !== undefined) {
      map.delete(oldestKey);
    }
  }
  map.set(key, value);
}

// Configurable limits with environment variable fallback
export function getRateLimitConfig(): RateLimitConfig {
  return {
    perMinute: parseInt(process.env.CHAT_RATE_LIMIT_PER_MINUTE || '10', 10),
    perHour: parseInt(process.env.CHAT_RATE_LIMIT_PER_HOUR || '40', 10),
    perDay: parseInt(process.env.CHAT_RATE_LIMIT_PER_DAY || '100', 10),
    maxMessageLength: parseInt(process.env.CHAT_MAX_MESSAGE_LENGTH || '1500', 10),
    maxOutputTokens: parseInt(process.env.CHAT_MAX_OUTPUT_TOKENS || '1200', 10),
    dailyTokenBudget: parseInt(process.env.CHAT_DAILY_TOKEN_BUDGET || '2500000', 10),
  };
}

interface WindowBucket {
  count: number;
  resetAt: number;
}

interface SessionRecord {
  minuteBucket: WindowBucket;
  hourBucket: WindowBucket;
  dayBucket: WindowBucket;
  inFlight: boolean;
  lastMessageHash?: string;
  lastMessageAt?: number;
  estimatedTokensToday: number;
}

interface IpAbuseRecord {
  minuteBucket: WindowBucket;
  flagged: boolean;
}

// Bounded In-Memory Storage Maps
const sessionStore = new Map<string, SessionRecord>();
const ipStore = new Map<string, IpAbuseRecord>();
const duplicateCache = new Map<string, number>(); // hash -> expiresAt

// Telemetry counters for operational monitoring
export const chatbotTelemetry = {
  totalRequests: 0,
  allowedRequests: 0,
  rateLimitedRequests: 0,
  duplicateBlocked: 0,
  injectionsDeflected: 0,
  estimatedTokensConsumedToday: 0,
  dailyBudgetExhaustedCount: 0,
  hourlyHistory: new Map<string, number>(), // "YYYY-MM-DD-HH" -> count
  lastResetDay: new Date().toISOString().slice(0, 10),
  maintenanceMode: false,
};

// Automatic cleanup every 5 minutes to prevent memory leaks
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();

    sessionStore.forEach((record, key) => {
      if (now > record.dayBucket.resetAt && !record.inFlight) {
        sessionStore.delete(key);
      }
    });

    ipStore.forEach((record, ip) => {
      if (now > record.minuteBucket.resetAt) {
        ipStore.delete(ip);
      }
    });

    duplicateCache.forEach((expiresAt, hash) => {
      if (now > expiresAt) {
        duplicateCache.delete(hash);
      }
    });

    const currentDay = new Date().toISOString().slice(0, 10);
    if (currentDay !== chatbotTelemetry.lastResetDay) {
      chatbotTelemetry.estimatedTokensConsumedToday = 0;
      chatbotTelemetry.lastResetDay = currentDay;
    }
  }, 5 * 60 * 1000).unref?.();
}

function isValidIpLiteral(candidate: string): boolean {
  return /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(candidate) || candidate.includes(':');
}

/**
 * Extract client IP without trusting client-spoofed left-most X-Forwarded-For values,
 * unverified CF-Connecting-IP headers, or unverified CloudFront-Viewer-Address headers.
 */
export function extractClientIp(req: NextRequest | Request): string {
  if ('headers' in req) {
    const isVerifiedCloudFront =
      hasValidCloudFrontOriginSecret(req.headers) || process.env.TRUST_CLOUDFRONT_PROXY === 'true';

    // 1. Amazon CloudFront: prefer CloudFront-Viewer-Address when origin secret/proxy is verified
    if (isVerifiedCloudFront) {
      const cfViewerIp = parseCloudFrontViewerAddress(req.headers.get('cloudfront-viewer-address'));
      if (cfViewerIp && isValidIpLiteral(cfViewerIp)) return cfViewerIp;
    }

    // 2. Cloudflare: only trust CF-Connecting-IP when explicitly deployed behind Cloudflare
    if (process.env.TRUST_CF_CONNECTING_IP === 'true') {
      const cfIp = req.headers.get('cf-connecting-ip')?.trim();
      if (cfIp && isValidIpLiteral(cfIp)) return cfIp;
    }

    // 3. Reverse proxies append connecting socket IPs on the right side.
    // Behind verified CloudFront -> origin proxy, the proxy appends CloudFront's edge IP on the right,
    // leaving the CloudFront-appended real client IP at the second-from-right position.
    const forwarded = req.headers.get('x-forwarded-for');
    if (forwarded) {
      const parts = forwarded
        .split(',')
        .map((p) => p.trim())
        .filter((p) => p.length > 0 && isValidIpLiteral(p));
      if (parts.length > 0) {
        if (isVerifiedCloudFront && parts.length >= 2) {
          return parts[parts.length - 2];
        }
        return parts[parts.length - 1];
      }
    }

    const realIp = req.headers.get('x-real-ip')?.trim();
    if (realIp && isValidIpLiteral(realIp)) return realIp;
  }
  return '127.0.0.1';
}

/**
 * Extract HMAC-verified chat session identifier or mint a new server session.
 * Never accepts unverified client headers (x-kairos-session) or unsigned cookies.
 */
export function getOrCreateSessionId(req: NextRequest): { sessionId: string; isNew: boolean } {
  const cookieSession =
    'cookies' in req && typeof req.cookies?.get === 'function'
      ? req.cookies.get('kairos_chat_session')?.value?.trim()
      : undefined;

  if (cookieSession) {
    const verified = verifySignedChatSessionCookieValue(cookieSession);
    if (verified) {
      return { sessionId: verified, isNew: false };
    }
  }

  const newId = `ksess_${crypto.randomBytes(16).toString('hex')}`;
  return { sessionId: newId, isNew: true };
}

export interface RateLimitCheckResult {
  allowed: boolean;
  status: number;
  reason?:
    | 'MINUTE_LIMIT'
    | 'HOUR_LIMIT'
    | 'DAY_LIMIT'
    | 'IP_ABUSE'
    | 'CONCURRENT_REQUEST'
    | 'DUPLICATE_REQUEST'
    | 'BUDGET_EXHAUSTED'
    | 'MAINTENANCE_MODE';
  error?: string;
  retryAfterSeconds: number;
  remainingMinute: number;
  remainingHour: number;
  remainingDay: number;
  sessionId: string;
  isNewSession: boolean;
}

/**
 * Comprehensive rate limiting & abuse check (in-memory layer)
 */
export function evaluateChatbotRateLimit(
  req: NextRequest,
  messageText: string,
  isAuthenticated: boolean = false
): RateLimitCheckResult {
  const now = Date.now();
  chatbotTelemetry.totalRequests++;

  const hourKey = new Date().toISOString().slice(0, 13);
  setBoundedMap(
    chatbotTelemetry.hourlyHistory,
    hourKey,
    (chatbotTelemetry.hourlyHistory.get(hourKey) || 0) + 1,
    720
  );

  if (chatbotTelemetry.maintenanceMode) {
    return {
      allowed: false,
      status: 503,
      reason: 'MAINTENANCE_MODE',
      error: 'The AI Assistant is currently undergoing scheduled maintenance. Please check back shortly.',
      retryAfterSeconds: 300,
      remainingMinute: 0,
      remainingHour: 0,
      remainingDay: 0,
      sessionId: '',
      isNewSession: false,
    };
  }

  const config = getRateLimitConfig();
  const { sessionId, isNew } = getOrCreateSessionId(req);
  const clientIp = extractClientIp(req);

  const limitMultiplier = isAuthenticated ? 2 : 1;
  const minuteLimit = config.perMinute * limitMultiplier;
  const hourLimit = config.perHour * limitMultiplier;
  const dayLimit = config.perDay * limitMultiplier;

  if (chatbotTelemetry.estimatedTokensConsumedToday >= config.dailyTokenBudget) {
    chatbotTelemetry.dailyBudgetExhaustedCount++;
    return {
      allowed: false,
      status: 503,
      reason: 'BUDGET_EXHAUSTED',
      error: 'The live AI Assistant has reached its aggregate daily community token quota. You can still check all rules and schedules on the website!',
      retryAfterSeconds: 3600,
      remainingMinute: 0,
      remainingHour: 0,
      remainingDay: 0,
      sessionId,
      isNewSession: isNew,
    };
  }

  const ipRecord = ipStore.get(clientIp);
  if (!ipRecord || now > ipRecord.minuteBucket.resetAt) {
    setBoundedMap(ipStore, clientIp, {
      minuteBucket: { count: 1, resetAt: now + 60_000 },
      flagged: false,
    });
  } else {
    ipRecord.minuteBucket.count++;
    if (ipRecord.minuteBucket.count > minuteLimit * 8) {
      chatbotTelemetry.rateLimitedRequests++;
      const retryAfter = Math.max(1, Math.ceil((ipRecord.minuteBucket.resetAt - now) / 1000));
      return {
        allowed: false,
        status: 429,
        reason: 'IP_ABUSE',
        error: `High traffic detected from your network. Please wait ${retryAfter} seconds before trying again.`,
        retryAfterSeconds: retryAfter,
        remainingMinute: 0,
        remainingHour: 0,
        remainingDay: 0,
        sessionId,
        isNewSession: isNew,
      };
    }
  }

  let session = sessionStore.get(sessionId);
  if (!session) {
    session = {
      minuteBucket: { count: 0, resetAt: now + 60_000 },
      hourBucket: { count: 0, resetAt: now + 3600_000 },
      dayBucket: { count: 0, resetAt: now + 86400_000 },
      inFlight: false,
      estimatedTokensToday: 0,
    };
    setBoundedMap(sessionStore, sessionId, session);
  }

  if (now > session.minuteBucket.resetAt) {
    session.minuteBucket = { count: 0, resetAt: now + 60_000 };
  }
  if (now > session.hourBucket.resetAt) {
    session.hourBucket = { count: 0, resetAt: now + 3600_000 };
  }
  if (now > session.dayBucket.resetAt) {
    session.dayBucket = { count: 0, resetAt: now + 86400_000 };
    session.estimatedTokensToday = 0;
  }

  if (session.inFlight) {
    chatbotTelemetry.rateLimitedRequests++;
    return {
      allowed: false,
      status: 429,
      reason: 'CONCURRENT_REQUEST',
      error: 'Please wait for your previous message to finish generating before sending another.',
      retryAfterSeconds: 3,
      remainingMinute: Math.max(0, minuteLimit - session.minuteBucket.count),
      remainingHour: Math.max(0, hourLimit - session.hourBucket.count),
      remainingDay: Math.max(0, dayLimit - session.dayBucket.count),
      sessionId,
      isNewSession: isNew,
    };
  }

  const queryHash = crypto
    .createHash('sha256')
    .update(`${sessionId}:${messageText.trim().toLowerCase()}`)
    .digest('hex');

  const duplicateExpiresAt = duplicateCache.get(queryHash);
  if (duplicateExpiresAt && now < duplicateExpiresAt) {
    chatbotTelemetry.duplicateBlocked++;
    return {
      allowed: false,
      status: 429,
      reason: 'DUPLICATE_REQUEST',
      error: 'You sent an identical question a moment ago. Please wait a few seconds before resending.',
      retryAfterSeconds: Math.max(1, Math.ceil((duplicateExpiresAt - now) / 1000)),
      remainingMinute: Math.max(0, minuteLimit - session.minuteBucket.count),
      remainingHour: Math.max(0, hourLimit - session.hourBucket.count),
      remainingDay: Math.max(0, dayLimit - session.dayBucket.count),
      sessionId,
      isNewSession: isNew,
    };
  }

  if (session.minuteBucket.count >= minuteLimit) {
    chatbotTelemetry.rateLimitedRequests++;
    const retryAfter = Math.max(1, Math.ceil((session.minuteBucket.resetAt - now) / 1000));
    return {
      allowed: false,
      status: 429,
      reason: 'MINUTE_LIMIT',
      error: `You've reached the current chat rate limit. Please wait ${retryAfter} seconds before sending another message.`,
      retryAfterSeconds: retryAfter,
      remainingMinute: 0,
      remainingHour: Math.max(0, hourLimit - session.hourBucket.count),
      remainingDay: Math.max(0, dayLimit - session.dayBucket.count),
      sessionId,
      isNewSession: isNew,
    };
  }

  if (session.hourBucket.count >= hourLimit) {
    chatbotTelemetry.rateLimitedRequests++;
    const retryAfter = Math.max(1, Math.ceil((session.hourBucket.resetAt - now) / 1000));
    return {
      allowed: false,
      status: 429,
      reason: 'HOUR_LIMIT',
      error: `You've reached the hourly chat usage limit (${hourLimit} requests/hr). Please wait a while before continuing.`,
      retryAfterSeconds: retryAfter,
      remainingMinute: 0,
      remainingHour: 0,
      remainingDay: Math.max(0, dayLimit - session.dayBucket.count),
      sessionId,
      isNewSession: isNew,
    };
  }

  if (session.dayBucket.count >= dayLimit) {
    chatbotTelemetry.rateLimitedRequests++;
    const retryAfter = Math.max(1, Math.ceil((session.dayBucket.resetAt - now) / 1000));
    return {
      allowed: false,
      status: 429,
      reason: 'DAY_LIMIT',
      error: `You've reached the daily chat limit (${dayLimit} requests/day). If you have further questions, please email the club at sistawscc@gmail.com!`,
      retryAfterSeconds: retryAfter,
      remainingMinute: 0,
      remainingHour: 0,
      remainingDay: 0,
      sessionId,
      isNewSession: isNew,
    };
  }

  session.minuteBucket.count++;
  session.hourBucket.count++;
  session.dayBucket.count++;
  session.inFlight = true;

  setBoundedMap(duplicateCache, queryHash, now + 5000);
  chatbotTelemetry.allowedRequests++;

  return {
    allowed: true,
    status: 200,
    retryAfterSeconds: 0,
    remainingMinute: minuteLimit - session.minuteBucket.count,
    remainingHour: hourLimit - session.hourBucket.count,
    remainingDay: dayLimit - session.dayBucket.count,
    sessionId,
    isNewSession: isNew,
  };
}

export function recordRequestCompletion(
  sessionId: string,
  estimatedInputTokens: number,
  estimatedOutputTokens: number
): void {
  const session = sessionStore.get(sessionId);
  if (session) {
    session.inFlight = false;
    const totalTokens = estimatedInputTokens + estimatedOutputTokens;
    session.estimatedTokensToday += totalTokens;
    chatbotTelemetry.estimatedTokensConsumedToday += totalTokens;
  }
}

export function releaseSessionLock(sessionId: string): void {
  const session = sessionStore.get(sessionId);
  if (session) {
    session.inFlight = false;
  }
}

export function getTelemetrySnapshot() {
  const config = getRateLimitConfig();
  const hourlyObj: Record<string, number> = {};
  chatbotTelemetry.hourlyHistory.forEach((v, k) => {
    hourlyObj[k] = v;
  });

  return {
    totalRequests: chatbotTelemetry.totalRequests,
    allowedRequests: chatbotTelemetry.allowedRequests,
    rateLimitedRequests: chatbotTelemetry.rateLimitedRequests,
    duplicateBlocked: chatbotTelemetry.duplicateBlocked,
    injectionsDeflected: chatbotTelemetry.injectionsDeflected,
    estimatedTokensConsumedToday: chatbotTelemetry.estimatedTokensConsumedToday,
    dailyBudgetExhaustedCount: chatbotTelemetry.dailyBudgetExhaustedCount,
    dailyTokenBudget: config.dailyTokenBudget,
    budgetUtilizationPercent: Number(
      ((chatbotTelemetry.estimatedTokensConsumedToday / config.dailyTokenBudget) * 100).toFixed(2)
    ),
    maintenanceMode: chatbotTelemetry.maintenanceMode,
    lastResetDay: chatbotTelemetry.lastResetDay,
    activeSessionsCount: sessionStore.size,
    hourlyHistory: hourlyObj,
  };
}

export function setMaintenanceMode(enabled: boolean): void {
  chatbotTelemetry.maintenanceMode = enabled;
}

export function resetDailyBudgetCounter(): void {
  chatbotTelemetry.estimatedTokensConsumedToday = 0;
  chatbotTelemetry.dailyBudgetExhaustedCount = 0;
}

export function resetRateLimitStoresForTesting(): void {
  sessionStore.clear();
  ipStore.clear();
  duplicateCache.clear();
  chatbotTelemetry.totalRequests = 0;
  chatbotTelemetry.allowedRequests = 0;
  chatbotTelemetry.rateLimitedRequests = 0;
  chatbotTelemetry.duplicateBlocked = 0;
  chatbotTelemetry.injectionsDeflected = 0;
  chatbotTelemetry.estimatedTokensConsumedToday = 0;
  chatbotTelemetry.dailyBudgetExhaustedCount = 0;
  chatbotTelemetry.hourlyHistory.clear();
  chatbotTelemetry.maintenanceMode = false;
}

export function createDetailedRateLimitResponse(result: RateLimitCheckResult): NextResponseType {
  const response = NextResponse.json(
    {
      success: false,
      error: result.error,
      reason: result.reason,
      retryAfter: result.retryAfterSeconds,
      limits: {
        remainingMinute: result.remainingMinute,
        remainingHour: result.remainingHour,
        remainingDay: result.remainingDay,
      },
    },
    {
      status: result.status,
      headers: {
        'Retry-After': String(result.retryAfterSeconds),
        'X-RateLimit-Remaining-Minute': String(result.remainingMinute),
        'X-RateLimit-Remaining-Hour': String(result.remainingHour),
        'X-RateLimit-Remaining-Day': String(result.remainingDay),
      },
    }
  );

  if (result.isNewSession && result.sessionId) {
    response.cookies.set('kairos_chat_session', createSignedChatSessionCookieValue(result.sessionId), {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 30 * 24 * 60 * 60,
    });
  }

  return response;
}

/**
 * Optional distributed rate-limit enforcement backed by Upstash Redis or Supabase RPC.
 * Falls back transparently when running locally / JSON fail-safe mode.
 */
export async function enforceDistributedRateLimit(
  req: NextRequest | Request,
  scope: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; remaining: number; resetAt: number; limit: number }> {
  const isTest =
    process.env.NODE_ENV === 'test' ||
    (process.env.NODE_ENV !== 'production' &&
      'headers' in req &&
      (req.headers.get('x-kairos-test-suite') === 'true' || req.headers.get('x-test-suite') === 'true'));
  if (isTest) {
    return { allowed: true, remaining: limit, resetAt: Date.now() + windowMs, limit };
  }

  const clientIp = extractClientIp(req);
  const key = `rl:${scope}:${clientIp}`;
  const now = Date.now();

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (redisUrl && redisToken) {
    try {
      const pipelineRes = await fetch(`${redisUrl.replace(/\/$/, '')}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['PEXPIRE', key, String(windowMs), 'NX'],
          ['PTTL', key],
        ]),
        signal: AbortSignal.timeout(1500),
      });
      if (pipelineRes.ok) {
        const data = (await pipelineRes.json()) as Array<{ result?: number }>;
        const count = Number(data?.[0]?.result || 1);
        const ttlMs = Math.max(1000, Number(data?.[2]?.result || windowMs));
        return {
          allowed: count <= limit,
          remaining: Math.max(0, limit - count),
          resetAt: now + ttlMs,
          limit,
        };
      }
    } catch {
      // Fallback to Supabase / local store
    }
  }

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const { getSupabaseAdminClient } = await import('./supabase');
      const supabase = getSupabaseAdminClient();
      if (supabase) {
        const { data, error } = await supabase.rpc('check_rate_limit', {
          p_key: key,
          p_limit: limit,
          p_window_ms: windowMs,
        });
        const row = Array.isArray(data) ? data[0] : data;
        if (!error && row && typeof row.allowed === 'boolean') {
          return {
            allowed: row.allowed,
            remaining: Number(row.remaining ?? 0),
            resetAt: Number(row.reset_at_ms ?? now + windowMs),
            limit,
          };
        }
      }
    } catch {
      // Fallback transparently when RPC not deployed or module unavailable
    }
  }

  if (process.env.KAIROS_DDB_TABLE?.trim()) {
    try {
      const { dynamodbDb } = await import('./dynamodb_repository.ts');
      const ddbResult = await dynamodbDb.incrementRateLimit(key, limit, windowMs);
      if (ddbResult) {
        return ddbResult;
      }
    } catch {
      // Fallback transparently when DynamoDB client is unavailable
    }
  }

  return { allowed: true, remaining: limit, resetAt: now + windowMs, limit };
}

export function checkRateLimit(
  req: NextRequest | Request,
  options: { limit?: number; windowMs?: number; identifier?: string } = {}
) {
  const isTest =
    process.env.NODE_ENV === 'test' ||
    (process.env.NODE_ENV !== 'production' &&
      'headers' in req &&
      (req.headers.get('x-kairos-test-suite') === 'true' || req.headers.get('x-test-suite') === 'true'));
  if (isTest) {
    return { allowed: true, remaining: 9999, resetAt: Date.now() + 60_000, limit: 9999 };
  }

  const clientIp = extractClientIp(req);
  const isLocalDev =
    process.env.NODE_ENV !== 'production' &&
    (clientIp === '127.0.0.1' || clientIp === '::1' || clientIp === 'localhost');
  const limit = isLocalDev ? (options.limit ?? 15) * 50 : options.limit ?? 15;
  const windowMs = options.windowMs ?? 60_000;
  let routeId = options.identifier;
  if (!routeId && 'url' in req && req.url) {
    try {
      routeId = new URL(req.url).pathname;
    } catch {
      routeId = undefined;
    }
  }
  const key = routeId ? `${clientIp}:${routeId}` : clientIp;
  const now = Date.now();

  const ipRecord = ipStore.get(key);
  if (!ipRecord || now > ipRecord.minuteBucket.resetAt) {
    setBoundedMap(ipStore, key, {
      minuteBucket: { count: 1, resetAt: now + windowMs },
      flagged: false,
    });
    return { allowed: true, remaining: limit - 1, resetAt: now + windowMs, limit };
  }

  if (ipRecord.minuteBucket.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: ipRecord.minuteBucket.resetAt, limit };
  }

  ipRecord.minuteBucket.count++;
  return {
    allowed: true,
    remaining: limit - ipRecord.minuteBucket.count,
    resetAt: ipRecord.minuteBucket.resetAt,
    limit,
  };
}

export function createRateLimitResponse(resetAt: number, limit: number): NextResponseType {
  const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  return NextResponse.json(
    {
      success: false,
      error: `Too many requests. Please wait ${retryAfterSeconds} seconds before sending another message.`,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(retryAfterSeconds),
        'X-RateLimit-Limit': String(limit),
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': String(resetAt),
      },
    }
  );
}
