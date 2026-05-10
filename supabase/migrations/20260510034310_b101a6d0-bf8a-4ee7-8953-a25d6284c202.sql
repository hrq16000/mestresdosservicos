-- has_role: usada apenas dentro de políticas RLS — não precisa ser executável por clientes
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;

-- handle_new_user_role: função de trigger, nunca é chamada por clientes
REVOKE EXECUTE ON FUNCTION public.handle_new_user_role() FROM PUBLIC, anon, authenticated;

-- snapshot_seo_override: função de trigger, nunca é chamada por clientes
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.snapshot_seo_override() FROM PUBLIC, anon, authenticated;

-- partner_coverage_stats: mantém execute para authenticated (admins) — checagem interna garante o resto
REVOKE EXECUTE ON FUNCTION public.partner_coverage_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.partner_coverage_stats() TO authenticated;