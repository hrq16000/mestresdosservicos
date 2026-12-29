DROP POLICY IF EXISTS "Public can insert funnel events" ON public.click_events;

CREATE POLICY "Public can insert funnel events" ON public.click_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    event_type = ANY (ARRAY['wa_funnel_open','wa_funnel_step','wa_funnel_submit','wa_click'])
    AND path LIKE '/%'
    AND length(path) <= 300
    AND (funnel_stage IS NULL OR funnel_stage = ANY (ARRAY['open','step','submit','click']))
    AND session_id IS NOT NULL
    AND length(session_id) BETWEEN 4 AND 100
    AND jsonb_typeof(metadata) = 'object'
    AND pg_column_size(metadata) <= 4096
  );