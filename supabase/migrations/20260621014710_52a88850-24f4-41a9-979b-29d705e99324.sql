
DROP POLICY IF EXISTS "Anyone can mark whatsapp sent on triage rows" ON public.terms_acceptance;

CREATE POLICY "Anon can finalize triage whatsapp_sent once"
ON public.terms_acceptance
FOR UPDATE
TO anon, authenticated
USING (
  terms_version LIKE 'triage-%'
  AND whatsapp_sent_at IS NULL
)
WITH CHECK (
  terms_version LIKE 'triage-%'
);

CREATE OR REPLACE FUNCTION public.tg_terms_acceptance_triage_guard()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  IF NEW.terms_version LIKE 'triage-%' AND NOT public.has_role(auth.uid(), 'admin'::public.app_role) THEN
    IF NEW.nome              IS DISTINCT FROM OLD.nome
       OR NEW.telefone        IS DISTINCT FROM OLD.telefone
       OR NEW.terms_version   IS DISTINCT FROM OLD.terms_version
       OR NEW.created_at      IS DISTINCT FROM OLD.created_at
       OR NEW.ip_address      IS DISTINCT FROM OLD.ip_address
       OR NEW.user_agent      IS DISTINCT FROM OLD.user_agent
    THEN
      RAISE EXCEPTION 'Only whatsapp finalization fields may be updated on triage rows';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS terms_acceptance_triage_guard ON public.terms_acceptance;
CREATE TRIGGER terms_acceptance_triage_guard
BEFORE UPDATE ON public.terms_acceptance
FOR EACH ROW
EXECUTE FUNCTION public.tg_terms_acceptance_triage_guard();
