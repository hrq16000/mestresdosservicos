
CREATE TABLE public.b2b_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  segmento TEXT NOT NULL CHECK (segmento IN ('condominio','imobiliaria','empresa','alto_padrao','outro')),
  nome TEXT NOT NULL,
  cargo TEXT,
  organizacao TEXT,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  cidade TEXT,
  unidades INTEGER,
  mensagem TEXT,
  origem TEXT NOT NULL DEFAULT 'lead_magnet_pmoc',
  lead_magnet TEXT,
  lgpd_consent BOOLEAN NOT NULL DEFAULT false,
  lgpd_consent_at TIMESTAMP WITH TIME ZONE,
  lgpd_policy_version TEXT NOT NULL DEFAULT '2026-06-20',
  user_agent TEXT,
  status TEXT NOT NULL DEFAULT 'novo',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT INSERT ON public.b2b_leads TO anon, authenticated;
GRANT SELECT, UPDATE ON public.b2b_leads TO authenticated;
GRANT ALL ON public.b2b_leads TO service_role;

ALTER TABLE public.b2b_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit B2B leads"
  ON public.b2b_leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (lgpd_consent = true);

CREATE POLICY "Admins can view B2B leads"
  ON public.b2b_leads FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update B2B leads"
  ON public.b2b_leads FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_b2b_leads_updated_at
  BEFORE UPDATE ON public.b2b_leads
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX b2b_leads_segmento_idx ON public.b2b_leads (segmento, created_at DESC);
CREATE INDEX b2b_leads_status_idx ON public.b2b_leads (status, created_at DESC);
