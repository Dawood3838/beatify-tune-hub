import { usePlayer } from "@/contexts/PlayerContext";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface LyricsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LyricsPanel = ({ isOpen, onClose }: LyricsPanelProps) => {
  const { currentSong, currentTime } = usePlayer();
  const activeLyricRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeLyricRef.current) {
      activeLyricRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [currentTime]);

  const lyrics = currentSong?.lyrics || [];
  const currentLyricIndex = lyrics.findIndex(
    (lyric, index) =>
      currentTime >= lyric.time &&
      (index === lyrics.length - 1 || currentTime < lyrics[index + 1].time)
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            {currentSong && (
              <>
                <img
                  src={currentSong.coverUrl}
                  alt={currentSong.title}
                  className="w-12 h-12 rounded"
                />
                <div className="text-left">
                  <p className="font-bold">{currentSong.title}</p>
                  <p className="text-sm text-muted-foreground">{currentSong.artist}</p>
                </div>
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto max-h-[60vh] px-4">
          {!currentSong ? (
            <p className="text-muted-foreground text-center mt-8">No song playing</p>
          ) : lyrics.length === 0 ? (
            <p className="text-muted-foreground text-center mt-8">
              No lyrics available for this song
            </p>
          ) : (
            <div className="space-y-6 py-4">
              {lyrics.map((lyric, index) => (
                <div
                  key={index}
                  ref={index === currentLyricIndex ? activeLyricRef : null}
                  className={`transition-all duration-300 ${
                    index === currentLyricIndex
                      ? "text-primary text-3xl font-bold scale-105"
                      : index < currentLyricIndex
                      ? "text-muted-foreground/60 text-xl"
                      : "text-muted-foreground text-xl"
                  }`}
                >
                  {lyric.text}
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
