
ALTER TABLE public.diagnostic_appointments
  ADD COLUMN IF NOT EXISTS quote_decision text CHECK (quote_decision IN ('approved','declined')),
  ADD COLUMN IF NOT EXISTS fee_charged boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS admin_notes text;
