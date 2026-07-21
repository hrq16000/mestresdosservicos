
CREATE TABLE public.service_price_overrides (
  key TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  item TEXT,
  price TEXT,
  duration TEXT,
  note TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id)
);
GRANT SELECT ON public.service_price_overrides TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.service_price_overrides TO authenticated;
GRANT ALL ON public.service_price_overrides TO service_role;
ALTER TABLE public.service_price_overrides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read price overrides" ON public.service_price_overrides
  FOR SELECT USING (true);
CREATE POLICY "admins insert price overrides" ON public.service_price_overrides
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admins update price overrides" ON public.service_price_overrides
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "admins delete price overrides" ON public.service_price_overrides
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
