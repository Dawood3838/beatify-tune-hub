import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Play, Users, Clock, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EpisodeRow } from "@/components/podcast/EpisodeRow";
import { 
  usePodcast, 
  useEpisodes, 
  useFollowPodcast, 
  useIsFollowing,
  useEpisodeProgress 
} from "@/hooks/usePodcasts";
import { Skeleton } from "@/components/ui/skeleton";

export default function PodcastDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: podcast, isLoading: loadingPodcast } = usePodcast(id!);
  const { data: episodes, isLoading: loadingEpisodes } = useEpisodes(id!);
  const { data: isFollowing } = useIsFollowing(id!);
  const followMutation = useFollowPodcast();

  const handleFollow = () => {
    if (!id) return;
    followMutation.mutate({ podcastId: id, follow: !isFollowing });
  };

  const totalDuration = episodes?.reduce((acc, ep) => acc + (ep.duration || 0), 0) || 0;
  const formatTotalDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  if (loadingPodcast) {
    return (
      <div className="p-6 pb-32">
        <div className="flex gap-6 mb-8">
          <Skeleton className="w-48 h-48 rounded-xl" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!podcast) {
    return (
      <div className="p-6 text-center">
        <p className="text-muted-foreground">Podcast not found</p>
        <Link to="/podcasts" className="text-primary hover:underline mt-4 inline-block">
          Back to podcasts
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 pb-32 min-h-screen">
      {/* Back Button */}
      <Link
        to="/podcasts"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to podcasts
      </Link>

      {/* Podcast Header */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="relative w-48 h-48 flex-shrink-0">
          {podcast.cover_url ? (
            <img
              src={podcast.cover_url}
              alt={podcast.title}
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
          ) : (
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <span className="text-6xl">🎙️</span>
            </div>
          )}
          {podcast.is_premium && (
            <div className="absolute top-2 right-2 bg-amber-500 text-black text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Crown className="w-3 h-3" />
              Premium
            </div>
          )}
        </div>

        <div className="flex-1">
          <span className="text-sm text-muted-foreground uppercase tracking-wider">Podcast</span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-1 mb-2">
            {podcast.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            {podcast.author_name || "Unknown Author"}
          </p>
          {podcast.category && (
            <Link
              to={`/podcasts?category=${podcast.category.id}`}
              className="inline-block text-sm bg-secondary text-secondary-foreground px-3 py-1 rounded-full hover:bg-secondary/80 transition-colors"
            >
              {podcast.category.name}
            </Link>
          )}

          {podcast.description && (
            <p className="text-muted-foreground mt-4 max-w-2xl">{podcast.description}</p>
          )}

          {/* Stats */}
          <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {podcast.view_count} views
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {episodes?.length || 0} episodes · {formatTotalDuration(totalDuration)}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-6">
            {episodes && episodes.length > 0 && (
              <Button asChild className="gap-2">
                <Link to={`/podcasts/episode/${episodes[0].id}`}>
                  <Play className="w-4 h-4" fill="currentColor" />
                  Play Latest
                </Link>
              </Button>
            )}
            <Button
              variant={isFollowing ? "secondary" : "outline"}
              onClick={handleFollow}
              disabled={followMutation.isPending}
            >
              {isFollowing ? "Following" : "Follow"}
            </Button>
          </div>
        </div>
      </div>

      {/* Episodes List */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Episodes</h2>
        
        {loadingEpisodes ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-lg" />
            ))}
          </div>
        ) : !episodes || episodes.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground bg-card rounded-xl">
            <p>No episodes available yet</p>
          </div>
        ) : (
          <div className="bg-card rounded-xl divide-y divide-border">
            {episodes.map((episode, index) => (
              <EpisodeRowWithProgress key={episode.id} episode={episode} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Wrapper to fetch progress for each episode
function EpisodeRowWithProgress({ episode, index }: { episode: any; index: number }) {
  const { data: progress } = useEpisodeProgress(episode.id);
  return <EpisodeRow episode={episode} index={index} progress={progress} />;
}
