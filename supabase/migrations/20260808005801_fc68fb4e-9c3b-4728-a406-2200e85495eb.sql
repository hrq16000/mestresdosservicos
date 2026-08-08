CREATE TABLE public.consent_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  analytics_storage BOOLEAN NOT NULL DEFAULT false,
  ad_storage BOOLEAN NOT NULL DEFAULT false,
  ad_user_data BOOLEAN NOT NULL DEFAULT false,
  ad_personalization BOOLEAN NOT NULL DEFAULT false,
  policy_version TEXT NOT NULL DEFAULT '2026-08-08',
  page_path TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT consent_preferences_session_length CHECK (length(session_id) BETWEEN 8 AND 100),
  CONSTRAINT consent_preferences_path_length CHECK (length(COALESCE(page_path, '')) <= 300),
  CONSTRAINT consent_preferences_agent_length CHECK (length(COALESCE(user_agent, '')) <= 500)
);
GRANT INSERT ON public.consent_preferences TO anon, authenticated;
GRANT SELECT, DELETE ON public.consent_preferences TO authenticated;
GRANT ALL ON public.consent_preferences TO service_role;
ALTER TABLE public.consent_preferences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can record consent decisions"
ON public.consent_preferences FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can read consent decisions"
ON public.consent_preferences FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can delete consent decisions"
ON public.consent_preferences FOR DELETE TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE INDEX consent_preferences_created_at_idx ON public.consent_preferences (created_at DESC);
CREATE INDEX consent_preferences_session_idx ON public.consent_preferences (session_id);