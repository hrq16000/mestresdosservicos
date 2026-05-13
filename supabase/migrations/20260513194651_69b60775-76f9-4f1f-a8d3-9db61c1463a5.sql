INSERT INTO storage.buckets (id, name, public)
VALUES ('testimonial-photos', 'testimonial-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view testimonial photos"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'testimonial-photos');

CREATE POLICY "Admins can upload testimonial photos"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'testimonial-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update testimonial photos"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'testimonial-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete testimonial photos"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'testimonial-photos' AND has_role(auth.uid(), 'admin'::app_role));