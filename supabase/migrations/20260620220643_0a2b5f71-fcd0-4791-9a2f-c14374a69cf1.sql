
ALTER TABLE public.b2b_leads
  ADD COLUMN IF NOT EXISTS pmoc_optin_token text UNIQUE,
  ADD COLUMN IF NOT EXISTS pmoc_optin_confirmed_at timestamptz,
  ADD COLUMN IF NOT EXISTS pmoc_full_sent_at timestamptz;

CREATE OR REPLACE FUNCTION public.confirm_pmoc_optin(_token text)
RETURNS TABLE(
  id uuid,
  nome text,
  organizacao text,
  cidade text,
  unidades integer,
  email text,
  lgpd_policy_version text,
  confirmed_at timestamptz,
  already_confirmed boolean
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.b2b_leads%ROWTYPE;
  v_already boolean := false;
BEGIN
  SELECT * INTO v_row FROM public.b2b_leads
  WHERE pmoc_optin_token = trim(_token)
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN;
  END IF;

  IF v_row.pmoc_optin_confirmed_at IS NOT NULL THEN
    v_already := true;
  ELSE
    UPDATE public.b2b_leads
       SET pmoc_optin_confirmed_at = now()
     WHERE b2b_leads.id = v_row.id
     RETURNING pmoc_optin_confirmed_at INTO v_row.pmoc_optin_confirmed_at;
  END IF;

  RETURN QUERY SELECT
    v_row.id,
    v_row.nome,
    v_row.organizacao,
    v_row.cidade,
    v_row.unidades,
    v_row.email,
    v_row.lgpd_policy_version,
    v_row.pmoc_optin_confirmed_at,
    v_already;
END;
$$;

GRANT EXECUTE ON FUNCTION public.confirm_pmoc_optin(text) TO anon, authenticated;
