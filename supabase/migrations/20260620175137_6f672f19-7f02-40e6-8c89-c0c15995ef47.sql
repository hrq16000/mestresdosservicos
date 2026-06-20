-- 1) Estender b2b_leads
ALTER TABLE public.b2b_leads
  ADD COLUMN IF NOT EXISTS protocol TEXT,
  ADD COLUMN IF NOT EXISTS urgencia TEXT,
  ADD COLUMN IF NOT EXISTS escopos TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS has_preventive_contract BOOLEAN,
  ADD COLUMN IF NOT EXISTS contacted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS internal_notes TEXT,
  ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS sla_label TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS b2b_leads_protocol_uidx
  ON public.b2b_leads (protocol) WHERE protocol IS NOT NULL;

-- 2) Tabela de eventos B2B (analytics interna)
CREATE TABLE IF NOT EXISTS public.b2b_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name TEXT NOT NULL,
  segment TEXT,
  page_path TEXT,
  protocol TEXT,
  session_id TEXT,
  user_agent TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS b2b_events_event_idx
  ON public.b2b_events (event_name, created_at DESC);
CREATE INDEX IF NOT EXISTS b2b_events_segment_idx
  ON public.b2b_events (segment, created_at DESC);
CREATE INDEX IF NOT EXISTS b2b_events_protocol_idx
  ON public.b2b_events (protocol);

GRANT SELECT, INSERT ON public.b2b_events TO anon;
GRANT SELECT, INSERT ON public.b2b_events TO authenticated;
GRANT ALL ON public.b2b_events TO service_role;

ALTER TABLE public.b2b_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert B2B events"
  ON public.b2b_events FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view B2B events"
  ON public.b2b_events FOR SELECT
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

-- 3) RPC pública para consulta de status
CREATE OR REPLACE FUNCTION public.lookup_b2b_lead_status(
  _protocol TEXT,
  _email TEXT
)
RETURNS TABLE (
  protocol TEXT,
  status TEXT,
  segmento TEXT,
  urgencia TEXT,
  sla_label TEXT,
  created_at TIMESTAMPTZ,
  contacted_at TIMESTAMPTZ
)
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    l.protocol,
    l.status,
    l.segmento,
    l.urgencia,
    l.sla_label,
    l.created_at,
    l.contacted_at
  FROM public.b2b_leads l
  WHERE l.protocol = upper(trim(_protocol))
    AND lower(trim(l.email)) = lower(trim(_email))
  LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.lookup_b2b_lead_status(TEXT, TEXT) TO anon, authenticated;