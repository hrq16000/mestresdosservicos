-- Bucket público para anexos dos posts
INSERT INTO storage.buckets (id, name, public)
VALUES ('article-assets', 'article-assets', true)
ON CONFLICT (id) DO NOTHING;

-- Tabela de mapeamento arquivo -> post
CREATE TABLE IF NOT EXISTS public.article_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_path TEXT NOT NULL UNIQUE,
  file_name TEXT NOT NULL,
  file_size BIGINT,
  folder TEXT,
  matched_slug TEXT,
  match_score NUMERIC(5,2),
  match_method TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_article_assets_slug ON public.article_assets(matched_slug);
CREATE INDEX IF NOT EXISTS idx_article_assets_status ON public.article_assets(status);

ALTER TABLE public.article_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view article_assets"
  ON public.article_assets FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert article_assets"
  ON public.article_assets FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update article_assets"
  ON public.article_assets FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete article_assets"
  ON public.article_assets FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_article_assets_updated_at
  BEFORE UPDATE ON public.article_assets
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Storage policies
CREATE POLICY "Public can read article-assets"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'article-assets');

CREATE POLICY "Admins can upload article-assets"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'article-assets' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update article-assets"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'article-assets' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete article-assets"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'article-assets' AND public.has_role(auth.uid(), 'admin'));