-- 1) partner_registrations: status só pode ser 'pending' no INSERT público
DROP POLICY IF EXISTS "Anyone can submit partner registration" ON public.partner_registrations;
CREATE POLICY "Anyone can submit partner registration"
  ON public.partner_registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(COALESCE(nome, '')) BETWEEN 2 AND 120
    AND length(COALESCE(telefone, '')) BETWEEN 8 AND 30
    AND length(COALESCE(cidade, '')) BETWEEN 2 AND 120
    AND length(COALESCE(uf, '')) = 2
    AND length(COALESCE(especialidade, '')) BETWEEN 2 AND 120
    AND length(COALESCE(observacoes, '')) <= 1000
    AND status = 'pending'
  );

-- 2) seo_override_versions: leitura pública removida; somente admins
DROP POLICY IF EXISTS "SEO versions readable by everyone" ON public.seo_override_versions;
CREATE POLICY "Admins read SEO versions"
  ON public.seo_override_versions
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

REVOKE SELECT ON public.seo_override_versions FROM anon;