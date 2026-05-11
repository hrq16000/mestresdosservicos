do $$
begin
  if exists (select 1 from cron.job where jobname = 'sitemap-refresh-daily') then
    perform cron.unschedule('sitemap-refresh-daily');
  end if;
end$$;

select cron.schedule(
  'sitemap-refresh-daily',
  '15 4 * * *',
  $$
  select net.http_post(
    url := 'https://vylpjfshosvsyntqwbmc.supabase.co/functions/v1/sitemap-refresh',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'apikey', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k'
    ),
    body := jsonb_build_object('source', 'pg_cron')
  );
  $$
);