-- Create artists table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.artists (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  bio text,
  avatar_url text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Artists can view their own profile" ON public.artists
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Artists can update their own profile" ON public.artists
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view artist profiles" ON public.artists
  FOR SELECT USING (true);

CREATE POLICY "Admins can view all artists" ON public.artists
  FOR SELECT USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_artists_updated_at
  BEFORE UPDATE ON public.artists
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create songs table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.songs (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_id uuid NOT NULL REFERENCES public.artists(id) ON DELETE CASCADE,
  title text NOT NULL,
  genre text,
  duration integer,
  audio_url text NOT NULL,
  cover_url text,
  lyrics text,
  views integer DEFAULT 0,
  likes integer DEFAULT 0,
  streams integer DEFAULT 0,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on songs
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for songs
CREATE POLICY "Anyone can view songs" ON public.songs
  FOR SELECT USING (true);

CREATE POLICY "Artists can manage their songs" ON public.songs
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.artists
      WHERE artists.id = songs.artist_id
      AND artists.user_id = auth.uid()
    )
  );

-- Trigger for songs updated_at
CREATE TRIGGER update_songs_updated_at
  BEFORE UPDATE ON public.songs
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create earnings table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.earnings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_id uuid NOT NULL REFERENCES public.artists(id) ON DELETE CASCADE,
  song_id uuid REFERENCES public.songs(id) ON DELETE SET NULL,
  amount numeric(10,2) NOT NULL,
  earned_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on earnings
ALTER TABLE public.earnings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for earnings
CREATE POLICY "Artists can view their earnings" ON public.earnings
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.artists
      WHERE artists.id = earnings.artist_id
      AND artists.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all earnings" ON public.earnings
  FOR SELECT USING (public.has_role(auth.uid(), 'admin'::app_role));