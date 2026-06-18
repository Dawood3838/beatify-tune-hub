import { Link } from "react-router-dom";
import { Play, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Podcast } from "@/hooks/usePodcasts";

interface PodcastCardProps {
  podcast: Podcast;
  className?: string;
}

export function PodcastCard({ podcast, className }: PodcastCardProps) {
  return (
    <Link
      to={`/podcasts/${podcast.id}`}
      className={cn(
        "group relative bg-card rounded-xl p-4 transition-all hover:bg-secondary/50 hover:shadow-card",
        className
      )}
    >
      <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-muted">
        {podcast.cover_url ? (
          <img
            src={podcast.cover_url}
            alt={podcast.title}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
            <span className="text-4xl">🎙️</span>
          </div>
        )}
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Play className="w-6 h-6 text-primary-foreground ml-0.5" fill="currentColor" />
          </div>
        </div>

        {/* Premium badge */}
        {podcast.is_premium && (
          <div className="absolute top-2 right-2 bg-amber-500 text-black text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Crown className="w-3 h-3" />
            Premium
          </div>
        )}
      </div>

      <h3 className="font-semibold text-foreground truncate mb-1">{podcast.title}</h3>
      <p className="text-sm text-muted-foreground truncate">
        {podcast.author_name || "Unknown Author"}
      </p>
      {podcast.category && (
        <span className="inline-block mt-2 text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
          {podcast.category.name}
        </span>
      )}
    </Link>
  );
}
