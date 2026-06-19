
-- 1) Bucket policies: drop broad SELECT (LIST). Public buckets still allow direct GET.
DROP POLICY IF EXISTS "Public can read article-assets" ON storage.objects;
DROP POLICY IF EXISTS "Public can view testimonial photos" ON storage.objects;

-- 2) Move pg_net out of public via drop+recreate (extension lacks SET SCHEMA support).
CREATE SCHEMA IF NOT EXISTS extensions;
GRANT USAGE ON SCHEMA extensions TO postgres, anon, authenticated, service_role;
DROP EXTENSION IF EXISTS pg_net;
CREATE EXTENSION pg_net WITH SCHEMA extensions;

-- 3) Ensure SECURITY DEFINER trigger still resolves `net.http_post` via search_path.
CREATE OR REPLACE FUNCTION public.notify_indexnow_on_seo_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'extensions'
AS $function$
DECLARE
  fn_url text := 'https://vylpjfshosvsyntqwbmc.supabase.co/functions/v1/indexnow-ping';
  anon_key text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k';
  payload jsonb;
BEGIN
  IF TG_OP = 'UPDATE' AND
     NEW.title IS NOT DISTINCT FROM OLD.title AND
     NEW.description IS NOT DISTINCT FROM OLD.description AND
     NEW.keywords IS NOT DISTINCT FROM OLD.keywords AND
     NEW.og_image IS NOT DISTINCT FROM OLD.og_image THEN
    RETURN NEW;
  END IF;

  payload := jsonb_build_object('paths', jsonb_build_array(NEW.path));

  PERFORM net.http_post(
    url := fn_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'apikey', anon_key,
      'Authorization', 'Bearer ' || anon_key
    ),
    body := payload
  );

  RETURN NEW;
END;
$function$;
