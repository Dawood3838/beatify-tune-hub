import { Album } from "@/data/mockData";
import { Play } from "lucide-react";
import { useState } from "react";

interface AlbumCardProps {
  album: Album;
  onPlay: (album: Album) => void;
}

export const AlbumCard = ({ album, onPlay }: AlbumCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-card rounded-lg p-4 transition-all duration-300 hover:bg-secondary cursor-pointer shadow-card hover:shadow-glow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onPlay(album)}
    >
      <div className="relative aspect-square mb-4 rounded-md overflow-hidden">
        <img
          src={album.coverUrl}
          alt={album.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-glow animate-in fade-in zoom-in duration-200">
              <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
            </div>
          </div>
        )}
      </div>
      
      <h3 className="font-semibold text-foreground truncate mb-1">{album.title}</h3>
      <p className="text-sm text-muted-foreground truncate">{album.artist}</p>
      <p className="text-xs text-muted-foreground mt-1">{album.genre}</p>
    </div>
  );
};
