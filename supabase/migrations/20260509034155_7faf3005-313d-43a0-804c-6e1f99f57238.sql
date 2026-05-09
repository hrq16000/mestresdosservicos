-- Create reviews table for real customer reviews per construction category/bairro
CREATE TABLE public.construction_reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  categoria_slug TEXT NOT NULL,
  bairro_slug TEXT,
  cidade TEXT,
  author_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  review_text TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_construction_reviews_lookup
  ON public.construction_reviews (categoria_slug, bairro_slug, is_published);

ALTER TABLE public.construction_reviews ENABLE ROW LEVEL SECURITY;

-- Public can read published reviews (for SEO display)
CREATE POLICY "Anyone can read published reviews"
  ON public.construction_reviews FOR SELECT
  USING (is_published = true);

-- Only admins can manage reviews
CREATE POLICY "Admins can manage reviews"
  ON public.construction_reviews FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));