-- Lead capture (callback request) table
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 2 AND 120),
  phone TEXT NOT NULL CHECK (length(regexp_replace(phone, '\D', '', 'g')) BETWEEN 8 AND 15),
  best_time TEXT NOT NULL CHECK (length(best_time) BETWEEN 1 AND 60),
  source TEXT,
  message TEXT CHECK (length(coalesce(message, '')) <= 1000),
  page_url TEXT CHECK (length(coalesce(page_url, '')) <= 500),
  user_agent TEXT CHECK (length(coalesce(user_agent, '')) <= 500),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','converted','discarded')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Anyone (anon visitors) can submit a callback request.
DROP POLICY IF EXISTS "Public can insert leads" ON public.leads;
CREATE POLICY "Public can insert leads"
ON public.leads FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(regexp_replace(phone, '\D', '', 'g')) BETWEEN 8 AND 15
  AND length(best_time) BETWEEN 1 AND 60
);

-- Only admins can read/update/delete leads (uses existing has_role(uuid, app_role)).
DROP POLICY IF EXISTS "Admins can view leads" ON public.leads;
CREATE POLICY "Admins can view leads"
ON public.leads FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can update leads" ON public.leads;
CREATE POLICY "Admins can update leads"
ON public.leads FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can delete leads" ON public.leads;
CREATE POLICY "Admins can delete leads"
ON public.leads FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));