GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.current_customer_phone() TO authenticated;
GRANT EXECUTE ON FUNCTION public.normalize_phone(text) TO authenticated;