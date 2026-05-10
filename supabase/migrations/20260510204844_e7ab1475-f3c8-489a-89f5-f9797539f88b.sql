-- Adiciona controle expl\u00edcito de aprova\u00e7\u00e3o de metadados SEO por rota.
ALTER TABLE public.seo_overrides
  ADD COLUMN IF NOT EXISTS approved_at timestamptz,
  ADD COLUMN IF NOT EXISTS approved_by uuid;

CREATE INDEX IF NOT EXISTS seo_overrides_approved_at_idx
  ON public.seo_overrides (approved_at);