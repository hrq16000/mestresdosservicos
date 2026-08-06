CREATE TABLE public.testimonial_moderation_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  testimonial_id uuid NOT NULL REFERENCES public.testimonials(id) ON DELETE CASCADE,
  action text NOT NULL,
  reason text,
  actor_id uuid REFERENCES auth.users(id),
  actor_email text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.testimonial_moderation_log TO authenticated;
GRANT ALL ON public.testimonial_moderation_log TO service_role;

ALTER TABLE public.testimonial_moderation_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read moderation log"
ON public.testimonial_moderation_log FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins can write moderation log"
ON public.testimonial_moderation_log FOR INSERT TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role) AND actor_id = auth.uid());

CREATE INDEX idx_testimonial_moderation_log_testimonial ON public.testimonial_moderation_log(testimonial_id, created_at DESC);