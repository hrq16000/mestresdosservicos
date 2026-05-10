-- ============================================================
-- Web Vitals (CLS/LCP) por rota — agregação cross-usuário
-- ============================================================
CREATE TABLE IF NOT EXISTS public.web_vitals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route text NOT NULL,
  metric text NOT NULL,
  value numeric NOT NULL,
  rating text NOT NULL,
  session_id text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.web_vitals ENABLE ROW LEVEL SECURITY;

-- Inserção pública com validação básica (sem auth)
CREATE POLICY "Public can insert web vitals"
  ON public.web_vitals
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(coalesce(route, '')) BETWEEN 1 AND 300
    AND metric IN ('LCP','CLS','INP','FCP','TTFB')
    AND rating IN ('good','needs-improvement','poor')
    AND value >= 0
    AND value <= 100000
  );

CREATE POLICY "Admins read web vitals"
  ON public.web_vitals
  FOR SELECT
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins delete web vitals"
  ON public.web_vitals
  FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX IF NOT EXISTS idx_web_vitals_route ON public.web_vitals(route);
CREATE INDEX IF NOT EXISTS idx_web_vitals_created_at ON public.web_vitals(created_at DESC);

-- ============================================================
-- Agendamento de diagnóstico (R$ 90 cobrado apenas se cancelar/não aprovar)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.diagnostic_appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  telefone text NOT NULL,
  servico text NOT NULL,
  cidade text NOT NULL,
  bairro text,
  endereco text,
  preferred_date date NOT NULL,
  preferred_period text NOT NULL,
  observacoes text,
  parking_info text,
  terms_accepted boolean NOT NULL DEFAULT false,
  diagnostic_fee numeric NOT NULL DEFAULT 90.00,
  status text NOT NULL DEFAULT 'pending',
  source text,
  user_agent text,
  ip_address text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.diagnostic_appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can insert diagnostic appointments"
  ON public.diagnostic_appointments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(trim(nome)) BETWEEN 2 AND 120
    AND length(regexp_replace(telefone, '\D', '', 'g')) BETWEEN 8 AND 15
    AND length(trim(servico)) BETWEEN 2 AND 120
    AND length(trim(cidade)) BETWEEN 2 AND 80
    AND length(coalesce(bairro,'')) <= 80
    AND length(coalesce(endereco,'')) <= 200
    AND length(coalesce(observacoes,'')) <= 1000
    AND preferred_period IN ('manha','tarde','noite','flexivel')
    AND terms_accepted = true
    AND status IN ('pending','confirmed','done','canceled','no_show')
  );

CREATE POLICY "Admins manage diagnostic appointments"
  ON public.diagnostic_appointments
  FOR ALL
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER trg_diagnostic_appointments_updated
  BEFORE UPDATE ON public.diagnostic_appointments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_diag_appt_created ON public.diagnostic_appointments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_diag_appt_status ON public.diagnostic_appointments(status);