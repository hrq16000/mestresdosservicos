DROP POLICY IF EXISTS "Public can record consent decisions" ON public.consent_preferences;
CREATE POLICY "Public can record consent decisions" ON public.consent_preferences
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(session_id) BETWEEN 8 AND 128
    AND length(policy_version) BETWEEN 1 AND 32
    AND (page_path IS NULL OR length(page_path) <= 512)
    AND (user_agent IS NULL OR length(user_agent) <= 512)
  );