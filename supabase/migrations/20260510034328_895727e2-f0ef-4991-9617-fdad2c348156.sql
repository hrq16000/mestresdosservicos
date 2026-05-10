CREATE OR REPLACE FUNCTION public.partner_coverage_stats()
 RETURNS TABLE(cidade text, uf text, especialidade text, total bigint)
 LANGUAGE plpgsql
 STABLE SECURITY INVOKER
 SET search_path TO 'public'
AS $function$
BEGIN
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