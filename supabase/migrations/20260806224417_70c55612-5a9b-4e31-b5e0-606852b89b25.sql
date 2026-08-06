CREATE TABLE public.os_lookup_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_masked text NOT NULL,
  ip_address text,
  user_agent text,
  protocols text[] NOT NULL DEFAULT '{}',
  results_count integer NOT NULL DEFAULT 0,
  viewed_fields text[] NOT NULL DEFAULT '{}',
  consent boolean NOT NULL DEFAULT false,
  outcome text NOT NULL DEFAULT 'ok',
  duration_ms integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.os_lookup_audit TO service_role;
GRANT SELECT ON public.os_lookup_audit TO authenticated;

ALTER TABLE public.os_lookup_audit ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read os lookup audit"
ON public.os_lookup_audit FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE INDEX idx_os_lookup_audit_created_at ON public.os_lookup_audit (created_at DESC);