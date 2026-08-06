DROP POLICY IF EXISTS "Anon can finalize triage whatsapp_sent once" ON public.terms_acceptance;

CREATE OR REPLACE FUNCTION public.finalize_triage_whatsapp(
  _id uuid,
  _payload_hash text DEFAULT NULL,
  _payload_length integer DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_updated int;
BEGIN
  UPDATE public.terms_acceptance
     SET whatsapp_sent_at = now(),
         whatsapp_payload_hash = COALESCE(_payload_hash, whatsapp_payload_hash),
         whatsapp_payload_length = COALESCE(_payload_length, whatsapp_payload_length)
   WHERE id = _id
     AND terms_version LIKE 'triage-%'
     AND whatsapp_sent_at IS NULL
     AND accepted_at > now() - interval '30 minutes';
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated > 0;
END;
$$;

REVOKE ALL ON FUNCTION public.finalize_triage_whatsapp(uuid, text, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.finalize_triage_whatsapp(uuid, text, integer) TO anon, authenticated;