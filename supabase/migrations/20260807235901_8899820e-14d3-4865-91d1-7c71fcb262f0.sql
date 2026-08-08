CREATE TABLE public.click_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  event_type text NOT NULL,
  funnel_stage text,
  cta_location text,
  viewport_bucket text,
  attribution_channel text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  service text,
  equipment_type text,
  city text,
  neighborhood text,
  session_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT click_events_event_type_allowlist CHECK (
    event_type IN ('wa_funnel_open','wa_funnel_step','wa_funnel_submit','wa_click')
  )
);

GRANT INSERT ON public.click_events TO anon;
GRANT INSERT, SELECT ON public.click_events TO authenticated;
GRANT ALL ON public.click_events TO service_role;

ALTER TABLE public.click_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can insert funnel events"
  ON public.click_events FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can read funnel events"
  ON public.click_events FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE INDEX click_events_created_at_idx ON public.click_events (created_at DESC);
CREATE INDEX click_events_path_event_idx ON public.click_events (path, event_type);