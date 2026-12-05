-- ==============================================================================
-- KAIROS 2027: SECURITY, RLS, WAITLIST UNIQUENESS & DISTRIBUTED RATE LIMITING
-- Migration: 20261205000001_harden_rls_and_waitlist.sql
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. DROP PERMISSIVE ANON/AUTHENTICATED RLS POLICIES ON SENSITIVE TABLES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "waitlist_anon_insert" ON public.waitlist;
DROP POLICY IF EXISTS "sponsors_anon_insert" ON public.sponsors;
DROP POLICY IF EXISTS "referrals_anon_insert" ON public.referrals;
DROP POLICY IF EXISTS "radar_signals_public_read" ON public.radar_signals;
DROP POLICY IF EXISTS "radar_signals_public_insert" ON public.radar_signals;
DROP POLICY IF EXISTS "judges_authenticated_select" ON public.judges;
DROP POLICY IF EXISTS "csat_anon_insert" ON public.csat_responses;
DROP POLICY IF EXISTS "org_members_public_read" ON public.org_members;
DROP POLICY IF EXISTS "teams_public_select_qualified" ON public.teams;
DROP POLICY IF EXISTS "teams_update_leader" ON public.teams;

-- ------------------------------------------------------------------------------
-- 2. NORMALIZE WAITLIST SCHEMA (DEDICATED COLUMNS + EMAIL UNIQUENESS)
-- ------------------------------------------------------------------------------
ALTER TABLE public.waitlist
    ADD COLUMN IF NOT EXISTS drive_folder_id TEXT,
    ADD COLUMN IF NOT EXISTS drive_folder_url TEXT,
    ADD COLUMN IF NOT EXISTS previous_hackathon_experience TEXT;

-- Backfill legacy overloaded motivation/portfolio_url values if present
UPDATE public.waitlist
SET
    drive_folder_id = COALESCE(
        drive_folder_id,
        CASE WHEN motivation LIKE 'gdrive_folder_id:%' THEN replace(motivation, 'gdrive_folder_id:', '') ELSE NULL END
    ),
    drive_folder_url = COALESCE(
        drive_folder_url,
        CASE WHEN portfolio_url LIKE '%drive.google.com%' THEN portfolio_url ELSE NULL END
    ),
    previous_hackathon_experience = COALESCE(
        previous_hackathon_experience,
        CASE WHEN experience_level IN ('Yes', 'No') THEN experience_level ELSE NULL END
    )
WHERE drive_folder_id IS NULL OR drive_folder_url IS NULL OR previous_hackathon_experience IS NULL;

-- Normalize email casing & deduplicate keeping newest record before adding UNIQUE index
UPDATE public.waitlist
SET email = lower(trim(email))
WHERE email <> lower(trim(email));

WITH ranked AS (
    SELECT id,
           ROW_NUMBER() OVER (PARTITION BY lower(email) ORDER BY created_at DESC, id DESC) AS rn
    FROM public.waitlist
)
DELETE FROM public.waitlist w
USING ranked r
WHERE w.id = r.id AND r.rn > 1;

CREATE UNIQUE INDEX IF NOT EXISTS uq_waitlist_email_lower ON public.waitlist (lower(email));

-- ------------------------------------------------------------------------------
-- 3. DISTRIBUTED RATE LIMITING TABLE & ATOMIC RPC
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.rate_limits (
    rate_key TEXT PRIMARY KEY,
    hit_count INTEGER NOT NULL DEFAULT 1,
    reset_at TIMESTAMPTZ NOT NULL
);

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "service_role_all_rate_limits" ON public.rate_limits;
CREATE POLICY "service_role_all_rate_limits"
    ON public.rate_limits FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.check_rate_limit(
    p_key TEXT,
    p_limit INTEGER,
    p_window_ms BIGINT
)
RETURNS TABLE(allowed BOOLEAN, remaining INTEGER, reset_at_ms BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_now TIMESTAMPTZ := clock_timestamp();
    v_next_reset TIMESTAMPTZ := v_now + (p_window_ms || ' milliseconds')::INTERVAL;
    v_count INTEGER;
    v_reset TIMESTAMPTZ;
BEGIN
    INSERT INTO public.rate_limits (rate_key, hit_count, reset_at)
    VALUES (p_key, 1, v_next_reset)
    ON CONFLICT (rate_key) DO UPDATE
    SET
        hit_count = CASE
            WHEN public.rate_limits.reset_at <= v_now THEN 1
            ELSE public.rate_limits.hit_count + 1
        END,
        reset_at = CASE
            WHEN public.rate_limits.reset_at <= v_now THEN v_next_reset
            ELSE public.rate_limits.reset_at
        END
    RETURNING public.rate_limits.hit_count, public.rate_limits.reset_at
    INTO v_count, v_reset;

    allowed := v_count <= p_limit;
    remaining := GREATEST(0, p_limit - v_count);
    reset_at_ms := FLOOR(EXTRACT(EPOCH FROM v_reset) * 1000)::BIGINT;
    RETURN NEXT;
END;
$$;

REVOKE ALL ON FUNCTION public.check_rate_limit(TEXT, INTEGER, BIGINT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_rate_limit(TEXT, INTEGER, BIGINT) TO service_role;
