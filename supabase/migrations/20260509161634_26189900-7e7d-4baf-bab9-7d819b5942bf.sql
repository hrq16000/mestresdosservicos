CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Versions / history table
CREATE TABLE public.seo_override_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  title text,
  description text,
  keywords text,
  og_image text,
  notes text,
  action text NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_seo_versions_path_changed ON public.seo_override_versions (path, changed_at DESC);

ALTER TABLE public.seo_override_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "SEO versions readable by everyone"
  ON public.seo_override_versions FOR SELECT USING (true);
CREATE POLICY "Admins delete SEO versions"
  ON public.seo_override_versions FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Trigger to snapshot every change
CREATE OR REPLACE FUNCTION public.snapshot_seo_override()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    INSERT INTO public.seo_override_versions (path, title, description, keywords, og_image, notes, action)
    VALUES (OLD.path, OLD.title, OLD.description, OLD.keywords, OLD.og_image, OLD.notes, 'delete');
    RETURN OLD;
  ELSE
    INSERT INTO public.seo_override_versions (path, title, description, keywords, og_image, notes, action)
    VALUES (NEW.path, NEW.title, NEW.description, NEW.keywords, NEW.og_image, NEW.notes, TG_OP);
    RETURN NEW;
  END IF;
END;
$$;

CREATE TRIGGER seo_overrides_snapshot
  AFTER INSERT OR UPDATE OR DELETE ON public.seo_overrides
  FOR EACH ROW EXECUTE FUNCTION public.snapshot_seo_override();

-- Validation reports table
CREATE TABLE public.seo_validation_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  total_routes integer NOT NULL DEFAULT 0,
  total_schemas integer NOT NULL DEFAULT 0,
  errors_count integer NOT NULL DEFAULT 0,
  warnings_count integer NOT NULL DEFAULT 0,
  issues jsonb NOT NULL DEFAULT '[]'::jsonb,
  source text NOT NULL DEFAULT 'build',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_seo_reports_created ON public.seo_validation_reports (created_at DESC);

ALTER TABLE public.seo_validation_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "SEO reports readable by everyone"
  ON public.seo_validation_reports FOR SELECT USING (true);
CREATE POLICY "Admins insert SEO reports"
  ON public.seo_validation_reports FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete SEO reports"
  ON public.seo_validation_reports FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));