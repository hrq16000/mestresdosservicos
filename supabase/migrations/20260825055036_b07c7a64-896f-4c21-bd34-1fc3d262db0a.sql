-- 1) Novos estágios do fluxo de OS
ALTER TYPE public.service_order_status ADD VALUE IF NOT EXISTS 'em_triagem';
ALTER TYPE public.service_order_status ADD VALUE IF NOT EXISTS 'coleta_agendada';
ALTER TYPE public.service_order_status ADD VALUE IF NOT EXISTS 'em_laboratorio';

-- 2) Log de auditoria de mudanças de status
CREATE TABLE IF NOT EXISTS public.service_order_status_log (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  service_order_id uuid NOT NULL REFERENCES public.service_orders(id) ON DELETE CASCADE,
  protocol text NOT NULL,
  old_status text,
  new_status text NOT NULL,
  changed_by uuid,
  changed_by_email text,
  note text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_so_status_log_order ON public.service_order_status_log (service_order_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_so_status_log_protocol ON public.service_order_status_log (protocol);

GRANT SELECT, INSERT ON public.service_order_status_log TO authenticated;
GRANT ALL ON public.service_order_status_log TO service_role;

ALTER TABLE public.service_order_status_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read service order status log"
ON public.service_order_status_log
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can insert service order status log"
ON public.service_order_status_log
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

-- 3) Realtime na tabela de OS
ALTER TABLE public.service_orders REPLICA IDENTITY FULL;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'service_orders'
  ) THEN
    EXECUTE 'ALTER PUBLICATION supabase_realtime ADD TABLE public.service_orders';
  END IF;
END $$;

-- 4) Consulta pública com rótulos dos novos estágios
CREATE OR REPLACE FUNCTION public.lookup_service_order_status(_protocol text, _wpp_last4 text)
 RETURNS TABLE(protocol text, status service_order_status, status_label text, created_at timestamp with time zone, status_updated_at timestamp with time zone, admin_notes text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT
    o.protocol,
    o.status,
    CASE o.status::text
      WHEN 'recebida' THEN 'Recebida'
      WHEN 'em_triagem' THEN 'Em triagem'
      WHEN 'em_diagnostico' THEN 'Em diagnóstico'
      WHEN 'coleta_agendada' THEN 'Coleta agendada'
      WHEN 'em_laboratorio' THEN 'Em laboratório'
      WHEN 'enviada_parceiro' THEN 'Enviada ao parceiro'
      WHEN 'concluida' THEN 'Concluída'
      WHEN 'cancelada' THEN 'Cancelada'
      ELSE 'Em andamento'
    END AS status_label,
    o.created_at,
    o.status_updated_at,
    o.admin_notes
  FROM public.service_orders o
  WHERE upper(trim(o.protocol)) = upper(trim(_protocol))
    AND right(regexp_replace(o.whatsapp, '\D', '', 'g'), 4) = right(regexp_replace(_wpp_last4, '\D', '', 'g'), 4)
  LIMIT 1;
$function$;