ALTER TABLE public.terms_acceptance
  ADD COLUMN IF NOT EXISTS whatsapp_payload_hash text,
  ADD COLUMN IF NOT EXISTS whatsapp_payload_length integer;

CREATE INDEX IF NOT EXISTS terms_acceptance_whatsapp_sent_idx
  ON public.terms_acceptance (whatsapp_sent_at DESC)
  WHERE whatsapp_sent_at IS NOT NULL;