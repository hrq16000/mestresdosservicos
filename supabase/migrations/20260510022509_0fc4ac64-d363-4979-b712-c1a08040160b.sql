
-- 1. Trigger functions: no client should call them
REVOKE ALL ON FUNCTION public.handle_new_user_role() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.snapshot_seo_override() FROM PUBLIC, anon, authenticated;

-- 2. has_role: required by RLS USING clauses for authenticated users only
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

-- 3. partner_coverage_stats: admins only — add internal admin guard and restrict EXECUTE
CREATE OR REPLACE FUNCTION public.partner_coverage_stats()
RETURNS TABLE(cidade text, uf text, especialidade text, total bigint)
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin'::public.app_role) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;
  RETURN QUERY
  SELECT
    initcap(trim(pr.cidade)) AS cidade,
    upper(trim(pr.uf)) AS uf,
    pr.especialidade,
    count(*)::bigint AS total
  FROM public.partner_registrations pr
  WHERE pr.status <> 'rejected'
  GROUP BY 1,2,3
  ORDER BY total DESC
  LIMIT 200;
END;
$function$;

REVOKE ALL ON FUNCTION public.partner_coverage_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.partner_coverage_stats() TO authenticated;
