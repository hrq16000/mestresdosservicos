ALTER TABLE public.terms_acceptance REPLICA IDENTITY FULL;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'terms_acceptance'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.terms_acceptance;
  END IF;
END $$;