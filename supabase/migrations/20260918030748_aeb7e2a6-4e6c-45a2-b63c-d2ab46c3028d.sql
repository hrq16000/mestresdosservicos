-- Normalização de telefone (apenas dígitos, com DDI 55 quando faltar)
CREATE OR REPLACE FUNCTION public.normalize_phone(_phone text)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT CASE
    WHEN _phone IS NULL THEN NULL
    WHEN length(regexp_replace(_phone, '\D', '', 'g')) IN (10, 11)
      THEN '55' || regexp_replace(_phone, '\D', '', 'g')
    ELSE regexp_replace(_phone, '\D', '', 'g')
  END
$$;

-- Perfil do cliente
CREATE TABLE IF NOT EXISTS public.customer_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  whatsapp text NOT NULL UNIQUE,
  nome text,
  notify_status boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.customer_profiles TO authenticated;
GRANT ALL ON public.customer_profiles TO service_role;
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Clientes leem o proprio perfil" ON public.customer_profiles
  FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Clientes criam o proprio perfil" ON public.customer_profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Clientes atualizam o proprio perfil" ON public.customer_profiles
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE TRIGGER trg_customer_profiles_updated_at BEFORE UPDATE ON public.customer_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Perfil do atendente
CREATE TABLE IF NOT EXISTS public.staff_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome text NOT NULL,
  whatsapp text,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.staff_profiles TO authenticated;
GRANT ALL ON public.staff_profiles TO service_role;
ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Atendente le o proprio perfil" ON public.staff_profiles
  FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins gerenciam atendentes" ON public.staff_profiles
  FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_staff_profiles_updated_at BEFORE UPDATE ON public.staff_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Ordens de serviço: dono e responsável
ALTER TABLE public.service_orders
  ADD COLUMN IF NOT EXISTS assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS customer_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_service_orders_assigned_to ON public.service_orders(assigned_to);
CREATE INDEX IF NOT EXISTS idx_service_orders_customer ON public.service_orders(customer_user_id);
CREATE INDEX IF NOT EXISTS idx_service_orders_phone ON public.service_orders(public.normalize_phone(whatsapp));

-- Vincula ordens antigas quando o cliente cria a conta
CREATE OR REPLACE FUNCTION public.tg_link_orders_to_customer()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.service_orders o
     SET customer_user_id = NEW.user_id
   WHERE o.customer_user_id IS NULL
     AND public.normalize_phone(o.whatsapp) = public.normalize_phone(NEW.whatsapp);
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.tg_link_orders_to_customer() FROM anon, authenticated;
CREATE TRIGGER trg_link_orders_to_customer AFTER INSERT ON public.customer_profiles
  FOR EACH ROW EXECUTE FUNCTION public.tg_link_orders_to_customer();

-- Telefone do cliente logado (evita recursão em políticas)
CREATE OR REPLACE FUNCTION public.current_customer_phone()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.normalize_phone(whatsapp) FROM public.customer_profiles WHERE user_id = auth.uid()
$$;
REVOKE EXECUTE ON FUNCTION public.current_customer_phone() FROM anon;

-- Ordens: cliente e atendente
CREATE POLICY "Clientes veem as proprias ordens" ON public.service_orders
  FOR SELECT TO authenticated
  USING (customer_user_id = auth.uid()
         OR (public.current_customer_phone() IS NOT NULL
             AND public.normalize_phone(whatsapp) = public.current_customer_phone()));
CREATE POLICY "Atendentes veem as ordens atribuidas" ON public.service_orders
  FOR SELECT TO authenticated
  USING (assigned_to = auth.uid() AND public.has_role(auth.uid(), 'atendente'));
CREATE POLICY "Atendentes atualizam as ordens atribuidas" ON public.service_orders
  FOR UPDATE TO authenticated
  USING (assigned_to = auth.uid() AND public.has_role(auth.uid(), 'atendente'))
  WITH CHECK (assigned_to = auth.uid() AND public.has_role(auth.uid(), 'atendente'));

-- Histórico de status
CREATE POLICY "Atendentes leem o log das proprias ordens" ON public.service_order_status_log
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.service_orders o
                 WHERE o.id = service_order_id AND o.assigned_to = auth.uid()));
CREATE POLICY "Atendentes registram log das proprias ordens" ON public.service_order_status_log
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.service_orders o
                      WHERE o.id = service_order_id AND o.assigned_to = auth.uid()));
CREATE POLICY "Clientes leem o log das proprias ordens" ON public.service_order_status_log
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.service_orders o
                 WHERE o.id = service_order_id
                   AND (o.customer_user_id = auth.uid()
                        OR (public.current_customer_phone() IS NOT NULL
                            AND public.normalize_phone(o.whatsapp) = public.current_customer_phone()))));

-- Triagens do próprio cliente
CREATE POLICY "Clientes veem as proprias triagens" ON public.terms_acceptance
  FOR SELECT TO authenticated
  USING (public.current_customer_phone() IS NOT NULL
         AND public.normalize_phone(telefone) = public.current_customer_phone());