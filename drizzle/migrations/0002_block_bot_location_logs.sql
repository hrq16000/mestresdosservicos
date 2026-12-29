ALTER TABLE public.location_consent_log
  ADD CONSTRAINT location_consent_log_no_bots
  CHECK (
    user_agent IS NULL
    OR user_agent !~* '(bot|crawler|spider|slurp|meta-(webindexer|externalagent)|mediapartners-google|googleother|google-inspectiontool|google-read-aloud|facebookexternalhit|headlesschrome|lighthouse|pagespeed|gtmetrix|pingdom|uptime|whatsapp|pinterest|chatgpt-user|claude-user|perplexity-user)'
  ) NOT VALID;