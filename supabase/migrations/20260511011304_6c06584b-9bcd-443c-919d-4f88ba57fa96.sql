CREATE TABLE IF NOT EXISTS public.location_consent_log (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT,
  source TEXT NOT NULL,
  provider TEXT,
  city TEXT,
  neighborhood TEXT,
  region TEXT,
  country TEXT,
  consent BOOLEAN NOT NULL DEFAULT false,
  page_path TEXT,
  user_agent TEXT,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.location_consent_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can insert location consent log" ON public.location_consent_log;
CREATE POLICY "Anyone can insert location consent log"
ON public.location_consent_log
FOR INSERT
TO anon, authenticated
WITH CHECK (
  source = ANY (ARRAY['ip','gps','manual','denied','error'])
  AND length(COALESCE(city,'')) <= 120
  AND length(COALESCE(neighborhood,'')) <= 120
  AND length(COALESCE(provider,'')) <= 60
  AND length(COALESCE(page_path,'')) <= 300
);

DROP POLICY IF EXISTS "Admins read location consent log" ON public.location_consent_log;
CREATE POLICY "Admins read location consent log"
ON public.location_consent_log
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins delete location consent log" ON public.location_consent_log;
CREATE POLICY "Admins delete location consent log"
ON public.location_consent_log
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX IF NOT EXISTS idx_location_consent_log_created_at ON public.location_consent_log (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_location_consent_log_session ON public.location_consent_log (session_id);