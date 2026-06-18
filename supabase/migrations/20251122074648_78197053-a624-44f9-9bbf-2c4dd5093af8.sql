-- Create storage buckets for music files
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('audio-files', 'audio-files', true),
  ('cover-images', 'cover-images', true);

-- RLS policies for audio files bucket
CREATE POLICY "Anyone can view audio files"
ON storage.objects FOR SELECT
USING (bucket_id = 'audio-files');

CREATE POLICY "Artists can upload audio files"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'audio-files' 
  AND EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'artist'
  )
);

CREATE POLICY "Artists can delete their audio files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'audio-files' 
  AND EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'artist'
  )
);

-- RLS policies for cover images bucket
CREATE POLICY "Anyone can view cover images"
ON storage.objects FOR SELECT
USING (bucket_id = 'cover-images');

CREATE POLICY "Artists can upload cover images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'cover-images' 
  AND EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'artist'
  )
);

CREATE POLICY "Artists can delete their cover images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'cover-images' 
  AND EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'artist'
  )
);