-- JKD Client Portal - Initial Schema
-- Run this in Supabase SQL Editor or via supabase db push

-- ============================================================
-- 1. PROFILES (extends Supabase auth.users)
-- ============================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin', 'csm')),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  avatar_url TEXT,
  onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- 2. INVITES (invite-only signup)
-- ============================================================
CREATE TABLE public.invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT,
  token TEXT NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(24), 'hex'),
  used BOOLEAN NOT NULL DEFAULT FALSE,
  used_by UUID REFERENCES public.profiles(id),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '7 days'),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 3. ONBOARDING SUBMISSIONS
-- ============================================================
CREATE TABLE public.onboarding_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  niche TEXT NOT NULL,
  person_name TEXT NOT NULL,
  offer TEXT NOT NULL,
  cold_email_script JSONB NOT NULL DEFAULT '{}',
  linkedin_script JSONB DEFAULT '{}',
  variables_needed TEXT[] NOT NULL DEFAULT '{}',
  send_volume_needed INTEGER NOT NULL DEFAULT 100,
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'processing', 'completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_onboarding_user_id ON public.onboarding_submissions(user_id);

-- ============================================================
-- 4. OFFERS
-- ============================================================
CREATE TABLE public.offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  submission_id UUID REFERENCES public.onboarding_submissions(id),
  business_name TEXT NOT NULL,
  offer_description TEXT NOT NULL,
  niche TEXT,
  target_audience TEXT,
  audit_status TEXT NOT NULL DEFAULT 'pending' CHECK (audit_status IN ('pending', 'approved', 'rejected', 'revision_requested')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_offers_user_id ON public.offers(user_id);

-- ============================================================
-- 5. SCRIPTS
-- ============================================================
CREATE TABLE public.scripts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  offer_id UUID REFERENCES public.offers(id) ON DELETE SET NULL,
  script_type TEXT NOT NULL DEFAULT 'cold_email' CHECK (script_type IN ('cold_email', 'linkedin')),
  subject_line TEXT,
  body TEXT NOT NULL,
  follow_ups JSONB DEFAULT '[]',
  variables_used TEXT[] DEFAULT '{}',
  audit_status TEXT NOT NULL DEFAULT 'pending' CHECK (audit_status IN ('pending', 'approved', 'rejected', 'revision_requested')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_scripts_user_id ON public.scripts(user_id);
CREATE INDEX idx_scripts_audit_status ON public.scripts(audit_status);

-- ============================================================
-- 6. DOMAINS
-- ============================================================
CREATE TABLE public.domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  domain_name TEXT NOT NULL,
  provider TEXT,
  purchase_status TEXT NOT NULL DEFAULT 'pending' CHECK (purchase_status IN ('pending', 'purchased', 'failed')),
  dns_configured BOOLEAN NOT NULL DEFAULT FALSE,
  spf_configured BOOLEAN NOT NULL DEFAULT FALSE,
  dkim_configured BOOLEAN NOT NULL DEFAULT FALSE,
  dmarc_configured BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_domains_user_id ON public.domains(user_id);

-- ============================================================
-- 7. INBOXES
-- ============================================================
CREATE TABLE public.inboxes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  domain_id UUID REFERENCES public.domains(id) ON DELETE SET NULL,
  email_address TEXT NOT NULL,
  display_name TEXT,
  provider TEXT DEFAULT 'google_workspace',
  instantly_account_id TEXT,
  warmup_status TEXT DEFAULT 'not_started' CHECK (warmup_status IN ('not_started', 'warming', 'ready', 'paused', 'error')),
  warmup_start_date TIMESTAMPTZ,
  daily_send_limit INTEGER DEFAULT 30,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'disabled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_inboxes_user_id ON public.inboxes(user_id);

-- ============================================================
-- 8. CAMPAIGNS
-- ============================================================
CREATE TABLE public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  offer_id UUID REFERENCES public.offers(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  instantly_campaign_id TEXT,
  pipeline_step INTEGER NOT NULL DEFAULT 1 CHECK (pipeline_step BETWEEN 1 AND 15),
  campaign_status TEXT NOT NULL DEFAULT 'setup' CHECK (campaign_status IN ('setup', 'warmup', 'ready', 'active', 'paused', 'completed', 'error')),
  total_leads INTEGER DEFAULT 0,
  launched_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_campaigns_user_id ON public.campaigns(user_id);
CREATE INDEX idx_campaigns_pipeline_step ON public.campaigns(pipeline_step);

-- ============================================================
-- 9. LEADS
-- ============================================================
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  campaign_id UUID REFERENCES public.campaigns(id) ON DELETE SET NULL,
  email TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  company_name TEXT,
  job_title TEXT,
  custom_fields JSONB DEFAULT '{}',
  source TEXT DEFAULT 'manual' CHECK (source IN ('manual', 'csv_upload', 'api', 'clay')),
  instantly_lead_id TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'uploaded', 'contacted', 'replied', 'interested', 'meeting_booked', 'not_interested', 'bounced')),
  enriched BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_leads_user_id ON public.leads(user_id);
CREATE INDEX idx_leads_campaign_id ON public.leads(campaign_id);
CREATE INDEX idx_leads_email ON public.leads(email);

-- ============================================================
-- 10. AUDITS (AI-generated + CSM review)
-- ============================================================
CREATE TABLE public.audits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES public.profiles(id),
  audit_type TEXT NOT NULL CHECK (audit_type IN ('offer', 'script', 'campaign')),
  entity_id UUID NOT NULL,
  ai_score TEXT CHECK (ai_score IN ('pass', 'needs_revision', 'fail')),
  ai_confidence INTEGER CHECK (ai_confidence BETWEEN 0 AND 100),
  ai_report JSONB DEFAULT '{}',
  csm_status TEXT NOT NULL DEFAULT 'pending' CHECK (csm_status IN ('pending', 'approved', 'rejected', 'revision_requested')),
  csm_feedback TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_audits_user_id ON public.audits(user_id);
CREATE INDEX idx_audits_csm_status ON public.audits(csm_status);
CREATE INDEX idx_audits_audit_type ON public.audits(audit_type);

-- ============================================================
-- 11. AUDIT PLAYBOOKS
-- ============================================================
CREATE TABLE public.audit_playbooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  playbook_type TEXT NOT NULL CHECK (playbook_type IN ('script', 'offer', 'linkedin', 'campaign')),
  file_url TEXT,
  file_name TEXT,
  file_size INTEGER,
  extracted_criteria JSONB DEFAULT '[]',
  uploaded_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 12. PIPELINE STEPS (per-client tracking)
-- ============================================================
CREATE TABLE public.pipeline_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  step_number INTEGER NOT NULL CHECK (step_number BETWEEN 1 AND 15),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'skipped')),
  completed_at TIMESTAMPTZ,
  completed_by UUID REFERENCES public.profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(campaign_id, step_number)
);
CREATE INDEX idx_pipeline_steps_campaign ON public.pipeline_steps(campaign_id);
CREATE INDEX idx_pipeline_steps_user ON public.pipeline_steps(user_id);

-- ============================================================
-- 13. CAMPAIGN METRICS
-- ============================================================
CREATE TABLE public.campaign_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  emails_sent INTEGER DEFAULT 0,
  opens INTEGER DEFAULT 0,
  unique_opens INTEGER DEFAULT 0,
  replies INTEGER DEFAULT 0,
  positive_replies INTEGER DEFAULT 0,
  bounces INTEGER DEFAULT 0,
  meetings_booked INTEGER DEFAULT 0,
  open_rate NUMERIC(5,2),
  reply_rate NUMERIC(5,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(campaign_id, date)
);
CREATE INDEX idx_metrics_campaign ON public.campaign_metrics(campaign_id);
CREATE INDEX idx_metrics_user ON public.campaign_metrics(user_id);
CREATE INDEX idx_metrics_date ON public.campaign_metrics(date);

-- ============================================================
-- 14. NOTIFICATIONS
-- ============================================================
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN (
    'audit_submitted', 'audit_approved', 'audit_rejected', 'audit_revision',
    'pipeline_update', 'campaign_launched', 'campaign_paused', 'campaign_error',
    'reply_received', 'system'
  )),
  title TEXT NOT NULL,
  message TEXT,
  link TEXT,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_notifications_user ON public.notifications(user_id);
CREATE INDEX idx_notifications_read ON public.notifications(read);

-- ============================================================
-- RLS POLICIES
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inboxes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_playbooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipeline_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: users read own, admins read all
CREATE POLICY profiles_select_own ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY profiles_select_admin ON public.profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY profiles_update_own ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Onboarding: users manage own, admins read all
CREATE POLICY onboarding_select_own ON public.onboarding_submissions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY onboarding_select_admin ON public.onboarding_submissions FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY onboarding_insert_own ON public.onboarding_submissions FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Offers, scripts, domains, inboxes, campaigns, leads: same pattern
CREATE POLICY offers_select ON public.offers FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY offers_insert ON public.offers FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY offers_update ON public.offers FOR UPDATE USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

CREATE POLICY scripts_select ON public.scripts FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY scripts_insert ON public.scripts FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY domains_select ON public.domains FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

CREATE POLICY inboxes_select ON public.inboxes FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

CREATE POLICY campaigns_select ON public.campaigns FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

CREATE POLICY leads_select ON public.leads FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

-- Audits: users see their own, admins see all
CREATE POLICY audits_select ON public.audits FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY audits_update_admin ON public.audits FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

-- Playbooks: admins only
CREATE POLICY playbooks_select ON public.audit_playbooks FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY playbooks_insert ON public.audit_playbooks FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

-- Pipeline steps: users see own, admins manage all
CREATE POLICY pipeline_select ON public.pipeline_steps FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

-- Metrics: users see own, admins see all
CREATE POLICY metrics_select ON public.campaign_metrics FOR SELECT USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);

-- Notifications: users see own only
CREATE POLICY notifications_select ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY notifications_update ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- Invites: admins manage
CREATE POLICY invites_select_admin ON public.invites FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
CREATE POLICY invites_insert_admin ON public.invites FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'csm'))
);
