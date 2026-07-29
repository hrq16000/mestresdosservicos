
CREATE TABLE public.storage_audit_log (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  bucket TEXT NOT NULL,
  object_path TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('upload', 'delete', 'sign', 'move')),
  actor_role TEXT NOT NULL DEFAULT 'anon',
  actor_id UUID,
  ip_address TEXT,
  user_agent TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_storage_audit_log_created_at ON public.storage_audit_log (created_at DESC);
CREATE INDEX idx_storage_audit_log_bucket_action ON public.storage_audit_log (bucket, action);

GRANT SELECT ON public.storage_audit_log TO authenticated;
GRANT ALL ON public.storage_audit_log TO service_role;

ALTER TABLE public.storage_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view storage audit log"
  ON public.storage_audit_log
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Only service role inserts audit log"
  ON public.storage_audit_log
  FOR INSERT
  TO service_role
  WITH CHECK (true);
