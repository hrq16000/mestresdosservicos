DROP POLICY IF EXISTS "Clientes veem as proprias ordens" ON public.service_orders;
DROP POLICY IF EXISTS "Clientes leem o log das proprias ordens" ON public.service_order_status_log;
DROP POLICY IF EXISTS "Clientes veem as proprias triagens" ON public.terms_acceptance;
DROP TRIGGER IF EXISTS trg_link_orders_to_customer ON public.customer_profiles;
REVOKE EXECUTE ON FUNCTION public.tg_link_orders_to_customer() FROM PUBLIC, anon, authenticated;

CREATE POLICY "Clientes veem somente ordens vinculadas" ON public.service_orders
  FOR SELECT TO authenticated
  USING (customer_user_id = auth.uid());

CREATE POLICY "Clientes leem log de ordens vinculadas" ON public.service_order_status_log
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.service_orders o
      WHERE o.id = service_order_id
        AND o.customer_user_id = auth.uid()
    )
  );