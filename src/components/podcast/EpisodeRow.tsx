import { Link } from "react-router-dom";
import { Play, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Episode } from "@/hooks/usePodcasts";

interface EpisodeRowProps {
  episode: Episode;
  index: number;
  progress?: { progress_seconds: number; completed: boolean } | null;
}

export function EpisodeRow({ episode, index, progress }: EpisodeRowProps) {
  const formatDuration = (seconds: number | null) => {
    if (!seconds) return "--:--";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercent = progress && episode.duration
    ? Math.min(100, (progress.progress_seconds / episode.duration) * 100)
    : 0;

  return (
    <Link
      to={`/podcasts/episode/${episode.id}`}
      className="group flex items-center gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors"
    >
      {/* Episode Number */}
      <div className="w-8 text-center text-muted-foreground text-sm font-medium">
        {episode.episode_number || index + 1}
      </div>

      {/* Play Button */}
      <Button
        variant="ghost"
        size="icon"
        className="w-10 h-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-primary/10 hover:bg-primary/20"
      >
        <Play className="w-4 h-4 text-primary" fill="currentColor" />
      </Button>

      {/* Episode Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-foreground truncate">{episode.title}</h4>
          {progress?.completed && (
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
          )}
        </div>
        {episode.description && (
          <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
            {episode.description}
          </p>
        )}
        
        {/* Progress bar */}
        {progressPercent > 0 && progressPercent < 100 && (
          <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden w-32">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </div>

      {/* Duration */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Clock className="w-4 h-4" />
        {formatDuration(episode.duration)}
      </div>

      {/* Date */}
      <div className="text-sm text-muted-foreground hidden md:block">
        {new Date(episode.created_at).toLocaleDateString()}
      </div>
    </Link>
  );
}
