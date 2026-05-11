-- Habilita pg_cron e pg_net para agendar invocações diárias
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Trigger: ao inserir/atualizar uma row em seo_overrides, dispara IndexNow para o path
CREATE OR REPLACE FUNCTION public.notify_indexnow_on_seo_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  fn_url text := 'https://vylpjfshosvsyntqwbmc.supabase.co/functions/v1/indexnow-ping';
  anon_key text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k';
  payload jsonb;
BEGIN
  -- Apenas dispara se mudou algo de SEO relevante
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
$$;

DROP TRIGGER IF EXISTS trg_seo_overrides_indexnow ON public.seo_overrides;
CREATE TRIGGER trg_seo_overrides_indexnow
  AFTER INSERT OR UPDATE ON public.seo_overrides
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_indexnow_on_seo_change();