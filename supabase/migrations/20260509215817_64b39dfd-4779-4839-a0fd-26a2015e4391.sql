-- 1) Novos campos na partner_registrations
ALTER TABLE public.partner_registrations
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS confirmed_location boolean NOT NULL DEFAULT false;

-- 2) Permitir UPDATE para admins (já tem ALL via "Admins can manage", mas garantir)
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname='public' AND tablename='partner_registrations'
      AND policyname='Admins can update partner registrations'
  ) THEN
    CREATE POLICY "Admins can update partner registrations"
      ON public.partner_registrations
      FOR UPDATE TO authenticated
      USING (has_role(auth.uid(), 'admin'::app_role))
      WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
  END IF;
END $$;

-- 3) Atualizar policy de INSERT para aceitar os novos campos
DROP POLICY IF EXISTS "Anyone can submit partner registration" ON public.partner_registrations;
CREATE POLICY "Anyone can submit partner registration"
  ON public.partner_registrations
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(coalesce(nome,'')) BETWEEN 2 AND 120
    AND length(coalesce(telefone,'')) BETWEEN 8 AND 30
    AND length(coalesce(cidade,'')) BETWEEN 2 AND 120
    AND length(coalesce(uf,'')) = 2
    AND length(coalesce(especialidade,'')) BETWEEN 2 AND 120
    AND length(coalesce(observacoes,'')) <= 1000
    AND status IN ('pending','approved','rejected')
  );

-- 4) Função pública agregada de cobertura (sem PII)
CREATE OR REPLACE FUNCTION public.partner_coverage_stats()
RETURNS TABLE (
  cidade text,
  uf text,
  especialidade text,
  total bigint
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    initcap(trim(cidade)) AS cidade,
    upper(trim(uf)) AS uf,
    especialidade,
    count(*)::bigint AS total
  FROM public.partner_registrations
  WHERE status <> 'rejected'
  GROUP BY 1,2,3
  ORDER BY total DESC
  LIMIT 200;
$$;

GRANT EXECUTE ON FUNCTION public.partner_coverage_stats() TO anon, authenticated;