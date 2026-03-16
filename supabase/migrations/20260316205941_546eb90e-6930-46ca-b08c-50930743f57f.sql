-- Tabela para registrar aceite dos termos de orçamento pré-aprovado
CREATE TABLE public.terms_acceptance (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  telefone TEXT NOT NULL,
  email TEXT,
  servico TEXT,
  ip_address TEXT,
  accepted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  terms_version TEXT NOT NULL DEFAULT '1.0'
);

-- Enable RLS
ALTER TABLE public.terms_acceptance ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public form, no auth required)
CREATE POLICY "Anyone can insert terms acceptance"
  ON public.terms_acceptance
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users can read
CREATE POLICY "Authenticated users can read terms acceptance"
  ON public.terms_acceptance
  FOR SELECT
  TO authenticated
  USING (true);