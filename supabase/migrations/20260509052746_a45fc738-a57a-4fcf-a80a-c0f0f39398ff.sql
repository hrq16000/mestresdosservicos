
ALTER TABLE public.construction_reviews
  ADD COLUMN IF NOT EXISTS is_approved boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_blocked boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS report_count integer NOT NULL DEFAULT 0;

UPDATE public.construction_reviews SET is_approved = true WHERE is_approved = false;

DROP POLICY IF EXISTS "Anyone can read published reviews" ON public.construction_reviews;
CREATE POLICY "Public can read approved reviews"
ON public.construction_reviews
FOR SELECT
TO public
USING (is_published = true AND is_approved = true AND is_blocked = false);

CREATE TABLE IF NOT EXISTS public.review_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id uuid NOT NULL REFERENCES public.construction_reviews(id) ON DELETE CASCADE,
  reason text NOT NULL,
  reporter_ip text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.review_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit report"
ON public.review_reports
FOR INSERT TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Admins can read reports"
ON public.review_reports
FOR SELECT TO authenticated
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage reports"
ON public.review_reports
FOR ALL TO authenticated
USING (has_role(auth.uid(), 'admin'))
WITH CHECK (has_role(auth.uid(), 'admin'));
