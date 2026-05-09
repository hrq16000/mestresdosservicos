
-- 1) Make quiz-photos bucket private and remove public/anon storage policies
UPDATE storage.buckets SET public = false WHERE id = 'quiz-photos';

DROP POLICY IF EXISTS "Public read quiz photos" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload quiz photos" ON storage.objects;
-- Uploads/reads will now flow through the quiz-upload edge function (service role).

-- 2) Tighten anon insert policies (replace "true" with cheap sanity checks)
DROP POLICY IF EXISTS "Anyone can insert terms acceptance" ON public.terms_acceptance;
CREATE POLICY "Anyone can insert terms acceptance"
ON public.terms_acceptance
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(coalesce(nome,'')) BETWEEN 2 AND 120
  AND length(coalesce(telefone,'')) BETWEEN 8 AND 30
);

DROP POLICY IF EXISTS "Anyone can submit report" ON public.review_reports;
CREATE POLICY "Anyone can submit report"
ON public.review_reports
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(coalesce(reason,'')) BETWEEN 3 AND 500
  AND review_id IS NOT NULL
);

-- 3) Lock down SECURITY DEFINER functions so only the DB itself (RLS / triggers) can call them
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user_role() FROM PUBLIC, anon, authenticated;
