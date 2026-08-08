-- 1) Validation on public telemetry inserts
ALTER TABLE public.click_events
  ADD CONSTRAINT click_events_text_lengths CHECK (
    length(path) <= 300
    AND length(COALESCE(funnel_stage, '')) <= 40
    AND length(COALESCE(cta_location, '')) <= 80
    AND length(COALESCE(viewport_bucket, '')) <= 20
    AND length(COALESCE(attribution_channel, '')) <= 120
    AND length(COALESCE(utm_source, '')) <= 120
    AND length(COALESCE(utm_medium, '')) <= 120
    AND length(COALESCE(utm_campaign, '')) <= 200
    AND length(COALESCE(service, '')) <= 120
    AND length(COALESCE(equipment_type, '')) <= 80
    AND length(COALESCE(city, '')) <= 120
    AND length(COALESCE(neighborhood, '')) <= 120
    AND length(COALESCE(session_id, '')) <= 100
    AND pg_column_size(metadata) <= 4096
  );

ALTER TABLE public.consent_preferences
  ADD CONSTRAINT consent_preferences_policy_version_length CHECK (length(policy_version) <= 40);

-- 2) Restrict internal pricing data; expose only customer-facing fields
DROP POLICY IF EXISTS "public read price overrides" ON public.service_price_overrides;

CREATE POLICY "admins read price overrides"
ON public.service_price_overrides
FOR SELECT TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE OR REPLACE FUNCTION public.get_service_price_overrides_public()
RETURNS TABLE(key text, category text, item text, price text, duration text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT o.key, o.category, o.item, o.price, o.duration
  FROM public.service_price_overrides o;
$$;

GRANT EXECUTE ON FUNCTION public.get_service_price_overrides_public() TO anon, authenticated;

REVOKE SELECT ON public.service_price_overrides FROM anon;

-- 3) Controlled admin write access to the private quiz-photos bucket
CREATE POLICY "Admins can upload quiz photos"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'quiz-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update quiz photos"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'quiz-photos' AND has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'quiz-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete quiz photos"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'quiz-photos' AND has_role(auth.uid(), 'admin'::app_role));