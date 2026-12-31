CREATE VIEW public.quiz_submissions_current_week_summary
WITH (security_invoker = true) AS
SELECT
  (date_trunc('week', timezone('America/Sao_Paulo', now())))::date AS week_start,
  COALESCE(NULLIF(btrim(servico), ''), 'Não informado') AS categoria,
  COALESCE(NULLIF(btrim(urgencia), ''), 'Não informada') AS urgencia,
  COALESCE(NULLIF(btrim(cidade), ''), 'Não informada') AS cidade,
  count(*)::integer AS total
FROM public.quiz_submissions
WHERE created_at >= (date_trunc('week', timezone('America/Sao_Paulo', now())) AT TIME ZONE 'America/Sao_Paulo')
GROUP BY 1, 2, 3, 4;

GRANT SELECT ON public.quiz_submissions_current_week_summary TO authenticated;
GRANT SELECT ON public.quiz_submissions_current_week_summary TO service_role;