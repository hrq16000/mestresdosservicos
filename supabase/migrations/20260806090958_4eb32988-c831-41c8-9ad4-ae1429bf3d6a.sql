DROP POLICY IF EXISTS "Admins can view all service orders" ON public.service_orders;
CREATE POLICY "Admins can view all service orders"
ON public.service_orders
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Anon can finalize triage whatsapp_sent once" ON public.terms_acceptance;
CREATE POLICY "Anon can finalize triage whatsapp_sent once"
ON public.terms_acceptance
FOR UPDATE
TO anon, authenticated
USING (
  terms_version LIKE 'triage-%'
  AND whatsapp_sent_at IS NULL
  AND accepted_at > now() - interval '30 minutes'
)
WITH CHECK (
  terms_version LIKE 'triage-%'
  AND accepted_at > now() - interval '30 minutes'
);