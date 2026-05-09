-- Bucket público para fotos do quiz de orçamento
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'quiz-photos',
  'quiz-photos',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
ON CONFLICT (id) DO NOTHING;

-- Qualquer pessoa pode fazer upload (orçamento sem login)
CREATE POLICY "Anyone can upload quiz photos"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'quiz-photos');

-- Leitura pública (URLs aparecem na mensagem do WhatsApp)
CREATE POLICY "Public read quiz photos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'quiz-photos');