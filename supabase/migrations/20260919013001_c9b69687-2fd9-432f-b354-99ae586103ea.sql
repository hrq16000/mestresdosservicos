DROP POLICY IF EXISTS "Atendentes veem as ordens atribuidas" ON public.service_orders;
DROP POLICY IF EXISTS "Atendentes atualizam as ordens atribuidas" ON public.service_orders;
DROP POLICY IF EXISTS "Atendentes leem o log das proprias ordens" ON public.service_order_status_log;
DROP POLICY IF EXISTS "Atendentes registram log das proprias ordens" ON public.service_order_status_log;

CREATE POLICY "Atendentes ativos veem as ordens atribuidas" ON public.service_orders
  FOR SELECT TO authenticated
  USING (
    assigned_to = auth.uid()
    AND public.has_role(auth.uid(), 'atendente')
    AND EXISTS (
      SELECT 1 FROM public.staff_profiles sp
      WHERE sp.user_id = auth.uid() AND sp.ativo = true
    )
  );

CREATE POLICY "Atendentes ativos atualizam as ordens atribuidas" ON public.service_orders
  FOR UPDATE TO authenticated
  USING (
    assigned_to = auth.uid()
    AND public.has_role(auth.uid(), 'atendente')
    AND EXISTS (
      SELECT 1 FROM public.staff_profiles sp
      WHERE sp.user_id = auth.uid() AND sp.ativo = true
    )
  )
  WITH CHECK (
    assigned_to = auth.uid()
    AND public.has_role(auth.uid(), 'atendente')
    AND EXISTS (
      SELECT 1 FROM public.staff_profiles sp
      WHERE sp.user_id = auth.uid() AND sp.ativo = true
    )
  );

CREATE POLICY "Atendentes ativos leem o log das proprias ordens" ON public.service_order_status_log
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.service_orders o
      JOIN public.staff_profiles sp ON sp.user_id = auth.uid() AND sp.ativo = true
      WHERE o.id = service_order_id
        AND o.assigned_to = auth.uid()
        AND public.has_role(auth.uid(), 'atendente')
    )
  );

CREATE POLICY "Atendentes ativos registram log das proprias ordens" ON public.service_order_status_log
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.service_orders o
      JOIN public.staff_profiles sp ON sp.user_id = auth.uid() AND sp.ativo = true
      WHERE o.id = service_order_id
        AND o.assigned_to = auth.uid()
        AND public.has_role(auth.uid(), 'atendente')
    )
  );