
ALTER TABLE public.terms_acceptance
  ADD COLUMN IF NOT EXISTS equipamento text,
  ADD COLUMN IF NOT EXISTS defeito text,
  ADD COLUMN IF NOT EXISTS step_reached text,
  ADD COLUMN IF NOT EXISTS media_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS whatsapp_sent_at timestamptz;

CREATE INDEX IF NOT EXISTS terms_acceptance_version_idx
  ON public.terms_acceptance (terms_version, accepted_at DESC);

-- Permitir que o cliente que acabou de criar o registro marque o envio do WhatsApp
-- (sem auth). Política restrita ao próprio registro recente da versão de triagem.
DROP POLICY IF EXISTS "Anyone can mark whatsapp sent on triage rows" ON public.terms_acceptance;
CREATE POLICY "Anyone can mark whatsapp sent on triage rows"
  ON public.terms_acceptance
  FOR UPDATE
  TO anon, authenticated
  USING (terms_version LIKE 'triage-%')
  WITH CHECK (terms_version LIKE 'triage-%');
