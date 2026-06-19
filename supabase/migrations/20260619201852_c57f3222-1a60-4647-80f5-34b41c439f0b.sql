
-- 1) terms_acceptance: revoke broad UPDATE; grant only the 3 tracking columns
REVOKE UPDATE ON public.terms_acceptance FROM anon, authenticated;
GRANT UPDATE (whatsapp_sent_at, whatsapp_payload_hash, whatsapp_payload_length)
  ON public.terms_acceptance TO anon, authenticated;

-- 2) quiz_submissions: restrict public INSERT status to 'novo'
DROP POLICY IF EXISTS "Anyone can submit quiz" ON public.quiz_submissions;
CREATE POLICY "Anyone can submit quiz"
ON public.quiz_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(COALESCE(nome, '')) BETWEEN 2 AND 120
  AND length(COALESCE(telefone, '')) BETWEEN 8 AND 30
  AND length(COALESCE(descricao, '')) <= 2000
  AND status = 'novo'
);
