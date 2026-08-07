CREATE TABLE public.seo_health_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL,
  site text NOT NULL,
  sitemap_urls integer NOT NULL DEFAULT 0,
  failed_critical integer NOT NULL DEFAULT 0,
  failed_minor integer NOT NULL DEFAULT 0,
  checks jsonb NOT NULL DEFAULT '[]'::jsonb,
  alerts jsonb NOT NULL DEFAULT '[]'::jsonb,
  source text NOT NULL DEFAULT 'manual'
);

CREATE INDEX seo_health_runs_created_at_idx ON public.seo_health_runs (created_at DESC);

GRANT SELECT ON public.seo_health_runs TO authenticated;
GRANT ALL ON public.seo_health_runs TO service_role;

ALTER TABLE public.seo_health_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read seo health runs"
ON public.seo_health_runs
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));