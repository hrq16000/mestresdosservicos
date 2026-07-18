
CREATE TABLE public.service_orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  protocol TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  address TEXT,
  description TEXT,
  media_refs JSONB DEFAULT '[]'::jsonb,
  ip_address TEXT,
  geo JSONB,
  user_agent TEXT,
  device TEXT,
  viewport TEXT,
  route TEXT,
  terms_version TEXT NOT NULL,
  accepted_terms BOOLEAN NOT NULL DEFAULT false,
  accepted_no_refund BOOLEAN NOT NULL DEFAULT false,
  accepted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.service_orders TO anon;
GRANT SELECT, INSERT ON public.service_orders TO authenticated;
GRANT ALL ON public.service_orders TO service_role;

ALTER TABLE public.service_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert service orders"
  ON public.service_orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view all service orders"
  ON public.service_orders FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE INDEX idx_service_orders_created_at ON public.service_orders(created_at DESC);
CREATE INDEX idx_service_orders_protocol ON public.service_orders(protocol);
