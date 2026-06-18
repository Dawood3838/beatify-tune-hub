-- Create user_roles table for role management (if not exists)
CREATE TABLE IF NOT EXISTS public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Artists table for artist-specific data
CREATE TABLE IF NOT EXISTS public.artists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  artist_name TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  verified BOOLEAN DEFAULT false,
  total_streams BIGINT DEFAULT 0,
  total_earnings DECIMAL(10,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;

-- Songs table (artist uploads)
CREATE TABLE IF NOT EXISTS public.songs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id UUID REFERENCES public.artists(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  cover_url TEXT,
  duration INTEGER DEFAULT 0,
  genre TEXT,
  release_date DATE DEFAULT CURRENT_DATE,
  views BIGINT DEFAULT 0,
  likes BIGINT DEFAULT 0,
  streams BIGINT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;

-- Song plays tracking
CREATE TABLE IF NOT EXISTS public.song_plays (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  played_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.song_plays ENABLE ROW LEVEL SECURITY;

-- Song likes
CREATE TABLE IF NOT EXISTS public.song_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  song_id UUID REFERENCES public.songs(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(song_id, user_id)
);

ALTER TABLE public.song_likes ENABLE ROW LEVEL SECURITY;

-- Earnings tracking
CREATE TABLE IF NOT EXISTS public.earnings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id UUID REFERENCES public.artists(id) ON DELETE CASCADE NOT NULL,
  song_id UUID REFERENCES public.songs(id) ON DELETE SET NULL,
  amount DECIMAL(10,2) NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  description TEXT
);

ALTER TABLE public.earnings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_roles
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_roles' AND policyname = 'Users can view their own roles') THEN
    CREATE POLICY "Users can view their own roles"
      ON public.user_roles FOR SELECT
      USING (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_roles' AND policyname = 'Admins can manage all roles') THEN
    CREATE POLICY "Admins can manage all roles"
      ON public.user_roles FOR ALL
      USING (public.has_role(auth.uid(), 'admin'));
  END IF;
END $$;

-- RLS Policies for artists
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'artists' AND policyname = 'Anyone can view artists') THEN
    CREATE POLICY "Anyone can view artists"
      ON public.artists FOR SELECT
      USING (true);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'artists' AND policyname = 'Artists can update their own profile') THEN
    CREATE POLICY "Artists can update their own profile"
      ON public.artists FOR UPDATE
      USING (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'artists' AND policyname = 'Users with artist role can create artist profile') THEN
    CREATE POLICY "Users with artist role can create artist profile"
      ON public.artists FOR INSERT
      WITH CHECK (public.has_role(auth.uid(), 'artist') AND auth.uid() = user_id);
  END IF;
END $$;

-- RLS Policies for songs
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'songs' AND policyname = 'Anyone can view songs') THEN
    CREATE POLICY "Anyone can view songs"
      ON public.songs FOR SELECT
      USING (true);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'songs' AND policyname = 'Artists can insert their own songs') THEN
    CREATE POLICY "Artists can insert their own songs"
      ON public.songs FOR INSERT
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.artists
          WHERE artists.id = artist_id AND artists.user_id = auth.uid()
        )
      );
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'songs' AND policyname = 'Artists can update their own songs') THEN
    CREATE POLICY "Artists can update their own songs"
      ON public.songs FOR UPDATE
      USING (
        EXISTS (
          SELECT 1 FROM public.artists
          WHERE artists.id = artist_id AND artists.user_id = auth.uid()
        )
      );
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'songs' AND policyname = 'Artists can delete their own songs') THEN
    CREATE POLICY "Artists can delete their own songs"
      ON public.songs FOR DELETE
      USING (
        EXISTS (
          SELECT 1 FROM public.artists
          WHERE artists.id = artist_id AND artists.user_id = auth.uid()
        )
      );
  END IF;
END $$;

-- RLS Policies for song_plays
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'song_plays' AND policyname = 'Anyone can insert play records') THEN
    CREATE POLICY "Anyone can insert play records"
      ON public.song_plays FOR INSERT
      WITH CHECK (true);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'song_plays' AND policyname = 'Artists can view plays for their songs') THEN
    CREATE POLICY "Artists can view plays for their songs"
      ON public.song_plays FOR SELECT
      USING (
        EXISTS (
          SELECT 1 FROM public.songs
          JOIN public.artists ON songs.artist_id = artists.id
          WHERE songs.id = song_id AND artists.user_id = auth.uid()
        )
      );
  END IF;
END $$;

-- RLS Policies for song_likes
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'song_likes' AND policyname = 'Anyone can view likes') THEN
    CREATE POLICY "Anyone can view likes"
      ON public.song_likes FOR SELECT
      USING (true);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'song_likes' AND policyname = 'Users can like songs') THEN
    CREATE POLICY "Users can like songs"
      ON public.song_likes FOR INSERT
      WITH CHECK (auth.uid() = user_id);
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'song_likes' AND policyname = 'Users can unlike their likes') THEN
    CREATE POLICY "Users can unlike their likes"
      ON public.song_likes FOR DELETE
      USING (auth.uid() = user_id);
  END IF;
END $$;

-- RLS Policies for earnings
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'earnings' AND policyname = 'Artists can view their earnings') THEN
    CREATE POLICY "Artists can view their earnings"
      ON public.earnings FOR SELECT
      USING (
        EXISTS (
          SELECT 1 FROM public.artists
          WHERE artists.id = artist_id AND artists.user_id = auth.uid()
        )
      );
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'earnings' AND policyname = 'Admins can manage earnings') THEN
    CREATE POLICY "Admins can manage earnings"
      ON public.earnings FOR ALL
      USING (public.has_role(auth.uid(), 'admin'));
  END IF;
END $$;

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_artists_updated_at ON public.artists;
CREATE TRIGGER update_artists_updated_at
  BEFORE UPDATE ON public.artists
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_songs_updated_at ON public.songs;
CREATE TRIGGER update_songs_updated_at
  BEFORE UPDATE ON public.songs
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();