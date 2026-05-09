CREATE TABLE IF NOT EXISTS public.quiz_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  telefone text NOT NULL,
  servico text,
  urgencia text,
  descricao text,
  cidade text,
  bairro text,
  endereco text,
  custom_city text,
  photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  detected_source text,
  status text NOT NULL DEFAULT 'novo',
  notes text,
  ip_address text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quiz"
ON public.quiz_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(coalesce(nome,'')) BETWEEN 2 AND 120
  AND length(coalesce(telefone,'')) BETWEEN 8 AND 30
  AND length(coalesce(descricao,'')) <= 2000
  AND status IN ('novo','em_atendimento','concluido','descartado')
);

CREATE POLICY "Admins read quiz submissions"
ON public.quiz_submissions
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins update quiz submissions"
ON public.quiz_submissions
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins delete quiz submissions"
ON public.quiz_submissions
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE INDEX IF NOT EXISTS idx_quiz_submissions_created_at ON public.quiz_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_status ON public.quiz_submissions (status);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_servico ON public.quiz_submissions (servico);

CREATE TRIGGER trg_quiz_submissions_updated_at
BEFORE UPDATE ON public.quiz_submissions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();