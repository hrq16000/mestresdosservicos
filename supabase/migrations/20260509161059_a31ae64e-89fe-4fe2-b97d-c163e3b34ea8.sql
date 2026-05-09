CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TABLE public.seo_overrides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL UNIQUE,
  title text,
  description text,
  keywords text,
  og_image text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.seo_overrides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "SEO overrides readable by everyone"
  ON public.seo_overrides FOR SELECT USING (true);
CREATE POLICY "Admins insert SEO overrides"
  ON public.seo_overrides FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update SEO overrides"
  ON public.seo_overrides FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete SEO overrides"
  ON public.seo_overrides FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER seo_overrides_updated_at
  BEFORE UPDATE ON public.seo_overrides
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.lighthouse_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text NOT NULL,
  strategy text NOT NULL DEFAULT 'mobile',
  performance_score numeric,
  seo_score numeric,
  accessibility_score numeric,
  best_practices_score numeric,
  lcp_ms numeric,
  inp_ms numeric,
  cls numeric,
  fcp_ms numeric,
  ttfb_ms numeric,
  raw jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_lighthouse_url_created ON public.lighthouse_runs (url, created_at DESC);

ALTER TABLE public.lighthouse_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lighthouse runs readable by everyone"
  ON public.lighthouse_runs FOR SELECT USING (true);
CREATE POLICY "Admins insert lighthouse runs"
  ON public.lighthouse_runs FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete lighthouse runs"
  ON public.lighthouse_runs FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));