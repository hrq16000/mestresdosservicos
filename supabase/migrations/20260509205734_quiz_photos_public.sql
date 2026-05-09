-- Tornar bucket de fotos do quiz público novamente (URL permanente, sem JWT)
UPDATE storage.buckets SET public = true WHERE id = 'quiz-photos';

-- Leitura pública (URLs aparecem na mensagem do WhatsApp)
DROP POLICY IF EXISTS "Public read quiz photos" ON storage.objects;
CREATE POLICY "Public read quiz photos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'quiz-photos');
