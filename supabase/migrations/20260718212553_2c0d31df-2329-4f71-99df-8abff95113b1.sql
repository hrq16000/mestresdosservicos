
-- Enum de status
DO $$ BEGIN
  CREATE TYPE public.service_order_status AS ENUM ('recebida','em_diagnostico','enviada_parceiro','concluida','cancelada');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.service_orders
  ADD COLUMN IF NOT EXISTS status public.service_order_status NOT NULL DEFAULT 'recebida',
  ADD COLUMN IF NOT EXISTS admin_notes text,
  ADD COLUMN IF NOT EXISTS status_updated_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS idx_service_orders_status ON public.service_orders(status);

-- updated_at trigger reutiliza a função existente
DROP TRIGGER IF EXISTS trg_service_orders_updated_at ON public.service_orders;
CREATE TRIGGER trg_service_orders_updated_at
BEFORE UPDATE ON public.service_orders
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Trigger para carimbar status_updated_at somente quando o status muda
CREATE OR REPLACE FUNCTION public.tg_service_order_status_stamp()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    NEW.status_updated_at := now();
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_service_orders_status_stamp ON public.service_orders;
CREATE TRIGGER trg_service_orders_status_stamp
BEFORE UPDATE ON public.service_orders
FOR EACH ROW EXECUTE FUNCTION public.tg_service_order_status_stamp();

-- Admin pode atualizar
DROP POLICY IF EXISTS "Admins can update service orders" ON public.service_orders;
CREATE POLICY "Admins can update service orders"
ON public.service_orders
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

-- Garante grants adequados (INSERT já aberto por policy)
GRANT SELECT, UPDATE ON public.service_orders TO authenticated;
GRANT INSERT ON public.service_orders TO anon;
GRANT ALL ON public.service_orders TO service_role;

-- Consulta pública de status: exige protocolo + últimos 4 dígitos do WhatsApp
CREATE OR REPLACE FUNCTION public.lookup_service_order_status(
  _protocol text,
  _wpp_last4 text
)
RETURNS TABLE(
  protocol text,
  status public.service_order_status,
  status_label text,
  created_at timestamptz,
  status_updated_at timestamptz,
  admin_notes text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    o.protocol,
    o.status,
    CASE o.status
      WHEN 'recebida' THEN 'Recebida'
      WHEN 'em_diagnostico' THEN 'Em diagnóstico'
      WHEN 'enviada_parceiro' THEN 'Enviada ao parceiro'
      WHEN 'concluida' THEN 'Concluída'
      WHEN 'cancelada' THEN 'Cancelada'
    END AS status_label,
    o.created_at,
    o.status_updated_at,
    o.admin_notes
  FROM public.service_orders o
  WHERE upper(trim(o.protocol)) = upper(trim(_protocol))
    AND right(regexp_replace(o.whatsapp, '\D', '', 'g'), 4) = right(regexp_replace(_wpp_last4, '\D', '', 'g'), 4)
  LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.lookup_service_order_status(text, text) TO anon, authenticated;
