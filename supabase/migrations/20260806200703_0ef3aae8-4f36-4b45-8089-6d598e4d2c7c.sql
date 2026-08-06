ALTER TABLE public.testimonials
  ADD COLUMN IF NOT EXISTS protocol text,
  ADD COLUMN IF NOT EXISTS publish_authorized boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS source text;

GRANT INSERT ON public.testimonials TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a review" ON public.testimonials;
CREATE POLICY "Anyone can submit a review"
ON public.testimonials
FOR INSERT
TO anon, authenticated
WITH CHECK (
  is_approved = false
  AND is_published = false
  AND is_blocked = false
  AND is_featured = false
  AND rating BETWEEN 1 AND 5
  AND length(author_name) BETWEEN 2 AND 80
  AND length(testimonial_text) BETWEEN 10 AND 1200
);