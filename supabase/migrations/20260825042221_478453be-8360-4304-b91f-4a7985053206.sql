CREATE TYPE public.alert_status AS ENUM ('pending', 'sent', 'error');

CREATE TABLE public.admin_alert_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_type text NOT NULL,
  service text,
  symptom text,
  locality text,
  channel text NOT NULL DEFAULT 'whatsapp',
  status public.alert_status NOT NULL DEFAULT 'pending',
  attempts integer NOT NULL DEFAULT 0,
  error_reason text,
  last_attempt_at timestamptz,
  retry_after timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, UPDATE ON public.admin_alert_log TO authenticated;
GRANT ALL ON public.admin_alert_log TO service_role;

ALTER TABLE public.admin_alert_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view alert log"
  ON public.admin_alert_log FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can update alert log"
  ON public.admin_alert_log FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE TRIGGER trg_admin_alert_log_updated_at
  BEFORE UPDATE ON public.admin_alert_log
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_admin_alert_log_created_at ON public.admin_alert_log (created_at DESC);
CREATE INDEX idx_admin_alert_log_status ON public.admin_alert_log (status);