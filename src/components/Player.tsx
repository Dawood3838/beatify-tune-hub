import { usePlayer } from "@/contexts/PlayerContext";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, List, Shuffle, Loader2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PlayerProps {
  onShowLyrics: () => void;
}

export const Player = ({ onShowLyrics }: PlayerProps) => {
  const {
    currentSong,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    isShuffle,
    togglePlay,
    seekTo,
    setVolume,
    playNext,
    playPrevious,
    toggleShuffle,
  } = usePlayer();

  const [isMuted, setIsMuted] = useState(false);

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleVolumeToggle = () => {
    if (isMuted) {
      setVolume(0.7);
      setIsMuted(false);
    } else {
      setVolume(0);
      setIsMuted(true);
    }
  };

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-player-bg border-t border-border backdrop-blur-lg z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center gap-6">
          {/* Song Info */}
          <div className="flex items-center gap-4 min-w-0 flex-1">
            <img
              src={currentSong.coverUrl}
              alt={currentSong.title}
              className="w-14 h-14 rounded object-cover shadow-lg"
            />
            <div className="min-w-0">
              <p className="font-semibold text-foreground truncate">{currentSong.title}</p>
              <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-2 flex-[2]">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={playPrevious}
                className="text-muted-foreground hover:text-foreground"
              >
                <SkipBack className="w-5 h-5" />
              </Button>

              <Button
                size="icon"
                onClick={togglePlay}
                disabled={isLoading}
                className="w-10 h-10 rounded-full bg-primary hover:bg-player-control-hover shadow-glow disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={playNext}
                className="text-muted-foreground hover:text-foreground"
              >
                <SkipForward className="w-5 h-5" />
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-3 w-full max-w-2xl">
              <span className="text-xs text-muted-foreground w-12 text-right">
                {formatTime(currentTime)}
              </span>
              <Slider
                value={[currentTime]}
                max={duration || 100}
                step={1}
                onValueChange={([value]) => seekTo(value)}
                className="flex-1"
              />
              <span className="text-xs text-muted-foreground w-12">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume & Extras */}
          <div className="flex items-center gap-4 flex-1 justify-end">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleShuffle}
              className={isShuffle ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-foreground"}
            >
              <Shuffle className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onShowLyrics}
              className="text-muted-foreground hover:text-foreground"
            >
              <List className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleVolumeToggle}
                className="text-muted-foreground hover:text-foreground"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </Button>
              <Slider
                value={[isMuted ? 0 : volume * 100]}
                max={100}
                step={1}
                onValueChange={([value]) => {
                  setVolume(value / 100);
                  setIsMuted(value === 0);
                }}
                className="w-24"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
