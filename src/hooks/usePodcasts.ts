import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface PodcastCategory {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
}

export interface Podcast {
  id: string;
  title: string;
  description: string | null;
  cover_url: string | null;
  category_id: string | null;
  author_name: string | null;
  is_premium: boolean;
  view_count: number;
  created_at: string;
  category?: PodcastCategory;
}

export interface Episode {
  id: string;
  podcast_id: string;
  title: string;
  description: string | null;
  audio_url: string;
  duration: number | null;
  episode_number: number | null;
  play_count: number;
  created_at: string;
  podcast?: Podcast;
}

export interface EpisodeProgress {
  id: string;
  user_id: string;
  episode_id: string;
  progress_seconds: number;
  completed: boolean;
}

// Fetch all categories
export function useCategories() {
  return useQuery({
    queryKey: ["podcast-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("podcast_categories")
        .select("*")
        .order("name");
      if (error) throw error;
      return data as PodcastCategory[];
    },
  });
}

// Fetch all podcasts
export function usePodcasts(categoryId?: string) {
  return useQuery({
    queryKey: ["podcasts", categoryId],
    queryFn: async () => {
      let query = supabase
        .from("podcasts")
        .select("*, category:podcast_categories(*)")
        .order("created_at", { ascending: false });

      if (categoryId) {
        query = query.eq("category_id", categoryId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Podcast[];
    },
  });
}

// Fetch single podcast with episodes
export function usePodcast(podcastId: string) {
  return useQuery({
    queryKey: ["podcast", podcastId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("podcasts")
        .select("*, category:podcast_categories(*)")
        .eq("id", podcastId)
        .single();
      if (error) throw error;
      return data as Podcast;
    },
    enabled: !!podcastId,
  });
}

// Fetch episodes for a podcast
export function useEpisodes(podcastId: string) {
  return useQuery({
    queryKey: ["episodes", podcastId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("episodes")
        .select("*")
        .eq("podcast_id", podcastId)
        .order("episode_number", { ascending: false });
      if (error) throw error;
      return data as Episode[];
    },
    enabled: !!podcastId,
  });
}

// Fetch single episode
export function useEpisode(episodeId: string) {
  return useQuery({
    queryKey: ["episode", episodeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("episodes")
        .select("*, podcast:podcasts(*, category:podcast_categories(*))")
        .eq("id", episodeId)
        .single();
      if (error) throw error;
      return data as Episode & { podcast: Podcast };
    },
    enabled: !!episodeId,
  });
}

// Follow/Unfollow podcast
export function useFollowPodcast() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ podcastId, follow }: { podcastId: string; follow: boolean }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      if (follow) {
        const { error } = await supabase
          .from("user_podcast_follows")
          .insert({ user_id: user.id, podcast_id: podcastId });
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("user_podcast_follows")
          .delete()
          .eq("user_id", user.id)
          .eq("podcast_id", podcastId);
        if (error) throw error;
      }
    },
    onSuccess: (_, { follow }) => {
      queryClient.invalidateQueries({ queryKey: ["followed-podcasts"] });
      toast.success(follow ? "Podcast followed!" : "Podcast unfollowed");
    },
    onError: () => {
      toast.error("Failed to update follow status");
    },
  });
}

// Get followed podcasts
export function useFollowedPodcasts() {
  return useQuery({
    queryKey: ["followed-podcasts"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("user_podcast_follows")
        .select("podcast_id, podcasts(*)")
        .eq("user_id", user.id);
      
      if (error) throw error;
      return data.map(d => d.podcasts) as Podcast[];
    },
  });
}

// Check if following
export function useIsFollowing(podcastId: string) {
  return useQuery({
    queryKey: ["is-following", podcastId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return false;

      const { data, error } = await supabase
        .from("user_podcast_follows")
        .select("id")
        .eq("user_id", user.id)
        .eq("podcast_id", podcastId)
        .maybeSingle();
      
      if (error) throw error;
      return !!data;
    },
    enabled: !!podcastId,
  });
}

// Recently played
export function useRecentlyPlayedPodcasts() {
  return useQuery({
    queryKey: ["recently-played-podcasts"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("recently_played_podcasts")
        .select("*, episode:episodes(*, podcast:podcasts(*))")
        .eq("user_id", user.id)
        .order("played_at", { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data;
    },
  });
}

// Save recently played
export function useSaveRecentlyPlayed() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (episodeId: string) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from("recently_played_podcasts")
        .upsert(
          { user_id: user.id, episode_id: episodeId, played_at: new Date().toISOString() },
          { onConflict: "user_id,episode_id" }
        );
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recently-played-podcasts"] });
    },
  });
}

// Episode progress
export function useEpisodeProgress(episodeId: string) {
  return useQuery({
    queryKey: ["episode-progress", episodeId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from("episode_progress")
        .select("*")
        .eq("user_id", user.id)
        .eq("episode_id", episodeId)
        .maybeSingle();
      
      if (error) throw error;
      return data as EpisodeProgress | null;
    },
    enabled: !!episodeId,
  });
}

// Save episode progress
export function useSaveEpisodeProgress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ episodeId, progressSeconds, completed }: { episodeId: string; progressSeconds: number; completed?: boolean }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase
        .from("episode_progress")
        .upsert(
          { 
            user_id: user.id, 
            episode_id: episodeId, 
            progress_seconds: progressSeconds,
            completed: completed || false,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id,episode_id" }
        );
      if (error) throw error;
    },
    onSuccess: (_, { episodeId }) => {
      queryClient.invalidateQueries({ queryKey: ["episode-progress", episodeId] });
    },
  });
}

// Search podcasts and episodes
export function useSearchPodcasts(query: string) {
  return useQuery({
    queryKey: ["search-podcasts", query],
    queryFn: async () => {
      if (!query.trim()) return { podcasts: [], episodes: [] };

      const [podcastsRes, episodesRes] = await Promise.all([
        supabase
          .from("podcasts")
          .select("*, category:podcast_categories(*)")
          .ilike("title", `%${query}%`)
          .limit(10),
        supabase
          .from("episodes")
          .select("*, podcast:podcasts(*)")
          .ilike("title", `%${query}%`)
          .limit(10),
      ]);

      return {
        podcasts: (podcastsRes.data || []) as Podcast[],
        episodes: (episodesRes.data || []) as (Episode & { podcast: Podcast })[],
      };
    },
    enabled: query.length > 0,
  });
}
