import { Song } from "@/data/mockData";
import { Play, Pause } from "lucide-react";
import { usePlayer } from "@/contexts/PlayerContext";

interface SongRowProps {
  song: Song;
  index: number;
}

export const SongRow = ({ song, index }: SongRowProps) => {
  const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handleClick = () => {
    if (isCurrentSong) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      onClick={handleClick}
      className={`group grid grid-cols-[auto,2fr,1fr,1fr,auto] gap-4 px-4 py-3 rounded-md hover:bg-secondary/50 cursor-pointer transition-colors ${
        isCurrentSong ? 'bg-secondary/30' : ''
      }`}
    >
      <div className="flex items-center justify-center w-10">
        {isCurrentSong && isPlaying ? (
          <Pause className="w-4 h-4 text-primary" />
        ) : (
          <Play className="w-4 h-4 text-muted-foreground group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        <span className={`text-sm text-muted-foreground group-hover:hidden ${isCurrentSong ? 'hidden' : ''}`}>
          {index + 1}
        </span>
      </div>

      <div className="flex items-center gap-3 min-w-0">
        <img
          src={song.coverUrl}
          alt={song.title}
          className="w-10 h-10 rounded object-cover"
        />
        <div className="min-w-0">
          <p className={`font-medium truncate ${isCurrentSong ? 'text-primary' : 'text-foreground'}`}>
            {song.title}
          </p>
          <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
        </div>
      </div>

      <div className="flex items-center">
        <p className="text-sm text-muted-foreground truncate">{song.album}</p>
      </div>

      <div className="flex items-center">
        <p className="text-sm text-muted-foreground">{song.genre}</p>
      </div>

      <div className="flex items-center">
        <p className="text-sm text-muted-foreground">{formatDuration(song.duration)}</p>
      </div>
    </div>
  );
};
