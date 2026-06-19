REVOKE UPDATE ON public.terms_acceptance FROM anon, authenticated;
GRANT UPDATE (whatsapp_sent_at, whatsapp_payload_hash, whatsapp_payload_length) ON public.terms_acceptance TO anon, authenticated;
GRANT ALL ON public.terms_acceptance TO service_role;