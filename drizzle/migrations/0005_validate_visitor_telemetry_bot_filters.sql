ALTER TABLE public.web_vitals
  VALIDATE CONSTRAINT web_vitals_no_bots;

ALTER TABLE public.consent_preferences
  VALIDATE CONSTRAINT consent_preferences_no_bots;