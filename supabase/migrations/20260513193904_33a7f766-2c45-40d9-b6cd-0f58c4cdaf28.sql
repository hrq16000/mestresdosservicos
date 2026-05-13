CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL,
  photo_url text,
  servico text NOT NULL,
  cidade text,
  bairro text,
  bairro_slug text,
  rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  testimonial_text text NOT NULL,
  is_featured boolean NOT NULL DEFAULT false,
  is_approved boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT true,
  is_blocked boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_testimonials_city_bairro ON public.testimonials (cidade, bairro_slug) WHERE is_approved AND is_published AND NOT is_blocked;
CREATE INDEX idx_testimonials_featured ON public.testimonials (is_featured DESC, display_order ASC, created_at DESC) WHERE is_approved AND is_published AND NOT is_blocked;

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read approved testimonials"
  ON public.testimonials FOR SELECT TO public
  USING (is_approved = true AND is_published = true AND is_blocked = false);

CREATE POLICY "Admins manage testimonials"
  ON public.testimonials FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();