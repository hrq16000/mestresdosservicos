ALTER TABLE public.web_vitals
  ADD CONSTRAINT web_vitals_no_bots
  CHECK (
    user_agent IS NULL
    OR user_agent !~* '(bot|crawler|spider|slurp|meta-(webindexer|externalagent)|mediapartners-google|googleother|google-inspectiontool|google-read-aloud|facebookexternalhit|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptime|whatsapp|pinterest|chatgpt-user|claude-user|perplexity-user)'
  ) NOT VALID;

ALTER TABLE public.consent_preferences
  ADD CONSTRAINT consent_preferences_no_bots
  CHECK (
    user_agent IS NULL
    OR user_agent !~* '(bot|crawler|spider|slurp|meta-(webindexer|externalagent)|mediapartners-google|googleother|google-inspectiontool|google-read-aloud|facebookexternalhit|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptime|whatsapp|pinterest|chatgpt-user|claude-user|perplexity-user)'
  ) NOT VALID;