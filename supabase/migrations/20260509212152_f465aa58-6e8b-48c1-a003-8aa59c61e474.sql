CREATE TABLE public.partner_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  telefone text NOT NULL,
  cidade text NOT NULL,
  uf text NOT NULL,
  especialidade text NOT NULL,
  experiencia text,
  observacoes text,
  detected_source text,
  terms_version text NOT NULL DEFAULT '1.0',
  ip_address text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.partner_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit partner registration"
ON public.partner_registrations
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(COALESCE(nome, '')) BETWEEN 2 AND 120
  AND length(COALESCE(telefone, '')) BETWEEN 8 AND 30
  AND length(COALESCE(cidade, '')) BETWEEN 2 AND 120
  AND length(COALESCE(uf, '')) BETWEEN 2 AND 2
  AND length(COALESCE(especialidade, '')) BETWEEN 2 AND 120
  AND length(COALESCE(observacoes, '')) <= 1000
);

CREATE POLICY "Admins can read partner registrations"
ON public.partner_registrations
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage partner registrations"
ON public.partner_registrations
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX idx_partner_registrations_created_at ON public.partner_registrations(created_at DESC);