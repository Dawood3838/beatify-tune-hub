import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { PodcastAudioPlayer } from "@/components/podcast/PodcastAudioPlayer";
import { useEpisode } from "@/hooks/usePodcasts";
import { Skeleton } from "@/components/ui/skeleton";

export default function EpisodePlayer() {
  const { episodeId } = useParams<{ episodeId: string }>();
  const { data: episode, isLoading } = useEpisode(episodeId!);

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return "--:--";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (isLoading) {
    return (
      <div className="p-6 pb-32 max-w-4xl mx-auto">
        <Skeleton className="h-6 w-32 mb-6" />
        <Skeleton className="h-64 rounded-xl mb-6" />
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-4 w-1/2 mb-8" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!episode) {
    return (
      <div className="p-6 text-center">
        <p className="text-muted-foreground">Episode not found</p>
        <Link to="/podcasts" className="text-primary hover:underline mt-4 inline-block">
          Back to podcasts
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 pb-32 max-w-4xl mx-auto min-h-screen">
      {/* Back Button */}
      <Link
        to={`/podcasts/${episode.podcast_id}`}
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to podcast
      </Link>

      {/* Audio Player */}
      <PodcastAudioPlayer
        episodeId={episode.id}
        audioUrl={episode.audio_url}
        title={episode.title}
        podcastTitle={episode.podcast?.title || ""}
        coverUrl={episode.podcast?.cover_url}
        isPremium={episode.podcast?.is_premium}
      />

      {/* Episode Info */}
      <div className="mt-8">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          {episode.episode_number && (
            <span className="bg-secondary px-2 py-0.5 rounded-full">
              Episode {episode.episode_number}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(episode.created_at).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {formatDuration(episode.duration)}
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          {episode.title}
        </h1>

        <Link
          to={`/podcasts/${episode.podcast_id}`}
          className="text-primary hover:underline"
        >
          {episode.podcast?.title}
        </Link>

        {episode.description && (
          <div className="mt-6 prose prose-invert max-w-none">
            <h3 className="text-lg font-semibold mb-2">Episode Description</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{episode.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
