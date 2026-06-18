-- Create podcast categories table
CREATE TABLE public.podcast_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create podcasts table
CREATE TABLE public.podcasts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  cover_url TEXT,
  category_id UUID REFERENCES public.podcast_categories(id) ON DELETE SET NULL,
  author_name TEXT,
  is_premium BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create episodes table
CREATE TABLE public.episodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  podcast_id UUID NOT NULL REFERENCES public.podcasts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  audio_url TEXT NOT NULL,
  duration INTEGER, -- in seconds
  episode_number INTEGER,
  play_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create user podcast follows table
CREATE TABLE public.user_podcast_follows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  podcast_id UUID NOT NULL REFERENCES public.podcasts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, podcast_id)
);

-- Create recently played podcasts table
CREATE TABLE public.recently_played_podcasts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  episode_id UUID NOT NULL REFERENCES public.episodes(id) ON DELETE CASCADE,
  played_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, episode_id)
);

-- Create episode progress table (save user's playback progress)
CREATE TABLE public.episode_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  episode_id UUID NOT NULL REFERENCES public.episodes(id) ON DELETE CASCADE,
  progress_seconds INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, episode_id)
);

-- Enable RLS on all tables
ALTER TABLE public.podcast_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.podcasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_podcast_follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recently_played_podcasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.episode_progress ENABLE ROW LEVEL SECURITY;

-- RLS Policies for podcast_categories (public read, admin write)
CREATE POLICY "Anyone can view categories" ON public.podcast_categories FOR SELECT USING (true);
CREATE POLICY "Admins can manage categories" ON public.podcast_categories FOR ALL USING (has_role(auth.uid(), 'admin'));

-- RLS Policies for podcasts (public read, admin write)
CREATE POLICY "Anyone can view podcasts" ON public.podcasts FOR SELECT USING (true);
CREATE POLICY "Admins can manage podcasts" ON public.podcasts FOR ALL USING (has_role(auth.uid(), 'admin'));

-- RLS Policies for episodes (public read, admin write)
CREATE POLICY "Anyone can view episodes" ON public.episodes FOR SELECT USING (true);
CREATE POLICY "Admins can manage episodes" ON public.episodes FOR ALL USING (has_role(auth.uid(), 'admin'));

-- RLS Policies for user_podcast_follows
CREATE POLICY "Users can view their follows" ON public.user_podcast_follows FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can follow podcasts" ON public.user_podcast_follows FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unfollow podcasts" ON public.user_podcast_follows FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for recently_played_podcasts
CREATE POLICY "Users can view their recently played" ON public.recently_played_podcasts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can add recently played" ON public.recently_played_podcasts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update recently played" ON public.recently_played_podcasts FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for episode_progress
CREATE POLICY "Users can view their progress" ON public.episode_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can save progress" ON public.episode_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update progress" ON public.episode_progress FOR UPDATE USING (auth.uid() = user_id);

-- Create triggers for updated_at
CREATE TRIGGER update_podcast_categories_updated_at BEFORE UPDATE ON public.podcast_categories FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_podcasts_updated_at BEFORE UPDATE ON public.podcasts FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_episodes_updated_at BEFORE UPDATE ON public.episodes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_episode_progress_updated_at BEFORE UPDATE ON public.episode_progress FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage buckets for podcast assets
INSERT INTO storage.buckets (id, name, public) VALUES ('podcast-covers', 'podcast-covers', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('podcast-audio', 'podcast-audio', true);

-- Storage policies for podcast-covers
CREATE POLICY "Anyone can view podcast covers" ON storage.objects FOR SELECT USING (bucket_id = 'podcast-covers');
CREATE POLICY "Admins can upload podcast covers" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'podcast-covers' AND has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update podcast covers" ON storage.objects FOR UPDATE USING (bucket_id = 'podcast-covers' AND has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete podcast covers" ON storage.objects FOR DELETE USING (bucket_id = 'podcast-covers' AND has_role(auth.uid(), 'admin'));

-- Storage policies for podcast-audio
CREATE POLICY "Anyone can view podcast audio" ON storage.objects FOR SELECT USING (bucket_id = 'podcast-audio');
CREATE POLICY "Admins can upload podcast audio" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'podcast-audio' AND has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update podcast audio" ON storage.objects FOR UPDATE USING (bucket_id = 'podcast-audio' AND has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete podcast audio" ON storage.objects FOR DELETE USING (bucket_id = 'podcast-audio' AND has_role(auth.uid(), 'admin'));

-- Insert default categories
INSERT INTO public.podcast_categories (name, description, icon) VALUES
  ('Technology', 'Tech news, gadgets, and innovation', 'Cpu'),
  ('Comedy', 'Laugh out loud with the best comedy podcasts', 'Laugh'),
  ('News', 'Stay updated with current events', 'Newspaper'),
  ('Education', 'Learn something new every day', 'GraduationCap'),
  ('Business', 'Entrepreneurship and business insights', 'Briefcase'),
  ('Health', 'Wellness, fitness, and mental health', 'Heart'),
  ('Music', 'Music discussions and interviews', 'Music'),
  ('Sports', 'Sports news and analysis', 'Trophy');