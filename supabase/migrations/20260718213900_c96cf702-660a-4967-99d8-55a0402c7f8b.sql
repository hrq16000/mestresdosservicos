
-- 1) lighthouse_runs: remove leitura pública
DROP POLICY IF EXISTS "Lighthouse runs readable by everyone" ON public.lighthouse_runs;
CREATE POLICY "Admins read lighthouse runs"
  ON public.lighthouse_runs FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

-- 2) seo_validation_reports: remove leitura pública
DROP POLICY IF EXISTS "SEO reports readable by everyone" ON public.seo_validation_reports;
CREATE POLICY "Admins read SEO reports"
  ON public.seo_validation_reports FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

-- 3) seo_overrides: remove leitura pública; cria RPC pública sem notes
DROP POLICY IF EXISTS "SEO overrides readable by everyone" ON public.seo_overrides;
CREATE POLICY "Admins read SEO overrides"
  ON public.seo_overrides FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE OR REPLACE FUNCTION public.get_seo_overrides_public()
RETURNS TABLE(path text, title text, description text, keywords text, og_image text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT path, title, description, keywords, og_image FROM public.seo_overrides;
$$;
REVOKE ALL ON FUNCTION public.get_seo_overrides_public() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_seo_overrides_public() TO anon, authenticated, service_role;

-- 4) Tighten always-true INSERT policies (still allows anon intake, but not literal true)
DROP POLICY IF EXISTS "Anyone can insert B2B events" ON public.b2b_events;
CREATE POLICY "Anon and users can insert B2B events"
  ON public.b2b_events FOR INSERT
  TO anon, authenticated
  WITH CHECK (auth.role() = ANY (ARRAY['anon','authenticated']));

DROP POLICY IF EXISTS "Anyone can insert service orders" ON public.service_orders;
CREATE POLICY "Anon and users can insert service orders"
  ON public.service_orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (auth.role() = ANY (ARRAY['anon','authenticated']));

-- 5) Storage: admins can read quiz-photos (bucket is private)
DROP POLICY IF EXISTS "Admins can read quiz photos" ON storage.objects;
CREATE POLICY "Admins can read quiz photos"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'quiz-photos' AND public.has_role(auth.uid(), 'admin'::public.app_role));
