-- ==============================================================================
-- KAIROS 2027: SUPABASE POSTGRESQL ROW LEVEL SECURITY (RLS) POLICIES
-- Migration: 20261112000002_row_level_security_policies.sql
-- Description: Strict least-privilege security policies protecting participant,
--              judge, sponsor, and operational data. All public writes route
--              through server-side API endpoints using service_role.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. ENABLE RLS ON ALL TABLES
-- ------------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feature_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.radar_signals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.judges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.csat_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.org_members ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 2. SERVICE ROLE / ADMIN BYPASS POLICIES
-- Backend server routes running with the service_role key have full CRUD access.
-- ------------------------------------------------------------------------------
CREATE POLICY "service_role_all_profiles" ON public.profiles FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_waitlist" ON public.waitlist FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_teams" ON public.teams FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_team_members" ON public.team_members FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_sponsors" ON public.sponsors FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_referrals" ON public.referrals FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_feature_flags" ON public.feature_flags FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_audit_logs" ON public.audit_logs FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_radar_signals" ON public.radar_signals FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_judges" ON public.judges FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_evaluations" ON public.evaluations FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_csat_responses" ON public.csat_responses FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "service_role_all_org_members" ON public.org_members FOR ALL TO service_role USING (true) WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 3. PROFILES POLICIES
-- Authenticated users may select/update their own profile only.
-- ------------------------------------------------------------------------------
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT TO authenticated
    USING (auth.uid()::text = id OR auth.jwt() ->> 'email' = email);

CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE TO authenticated
    USING (auth.uid()::text = id OR auth.jwt() ->> 'email' = email)
    WITH CHECK (auth.uid()::text = id OR auth.jwt() ->> 'email' = email);

-- ------------------------------------------------------------------------------
-- 4. WAITLIST POLICIES (Server-mediated INSERT via service_role only)
-- ------------------------------------------------------------------------------
CREATE POLICY "waitlist_select_own" ON public.waitlist FOR SELECT TO authenticated
    USING (auth.jwt() ->> 'email' = email);

-- ------------------------------------------------------------------------------
-- 5. TEAMS & TEAM MEMBERS POLICIES
-- ------------------------------------------------------------------------------
CREATE POLICY "teams_select_own" ON public.teams FOR SELECT TO authenticated
    USING (
        leader_email = (auth.jwt() ->> 'email') OR
        id IN (SELECT team_id FROM public.team_members WHERE email = (auth.jwt() ->> 'email'))
    );

CREATE POLICY "team_members_select_own_team" ON public.team_members FOR SELECT TO authenticated
    USING (
        team_id IN (SELECT id FROM public.teams WHERE leader_email = (auth.jwt() ->> 'email')) OR
        team_id IN (SELECT team_id FROM public.team_members WHERE email = (auth.jwt() ->> 'email'))
    );

-- ------------------------------------------------------------------------------
-- 6. FEATURE FLAGS POLICIES (Read-only public flags)
-- ------------------------------------------------------------------------------
CREATE POLICY "feature_flags_public_read" ON public.feature_flags FOR SELECT TO anon, authenticated
    USING (true);

-- All other tables (sponsors, referrals, audit_logs, radar_signals, judges,
-- evaluations, csat_responses, org_members) are strictly service_role only.
