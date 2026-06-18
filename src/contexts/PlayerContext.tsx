import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { Song } from '@/data/mockData';

interface PlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  queue: Song[];
  isShuffle: boolean;
  playSong: (song: Song) => void;
  togglePlay: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  playNext: () => void;
  playPrevious: () => void;
  addToQueue: (song: Song) => void;
  toggleShuffle: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [queue, setQueue] = useState<Song[]>([]);
  const [isShuffle, setIsShuffle] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playRequestId = useRef(0);
  const isChangingSong = useRef(false);

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.preload = 'auto';
    audioRef.current.volume = volume;

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      if (!isChangingSong.current) {
        setCurrentTime(audio.currentTime);
      }
    };
    
    const handleDurationChange = () => {
      if (!isNaN(audio.duration) && isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    
    const handleLoadStart = () => {
      setIsLoading(true);
    };
    
    const handleCanPlay = () => {
      setIsLoading(false);
    };
    
    const handleWaiting = () => {
      setIsLoading(true);
    };
    
    const handlePlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
    };
    
    const handleEnded = () => {
      setIsPlaying(false);
      playNext();
    };
    
    const handlePause = () => {
      if (!isChangingSong.current) {
        setIsPlaying(false);
      }
    };
    
    const handleError = (e: Event) => {
      console.error('Audio error:', e);
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const playSong = (song: Song) => {
    if (!audioRef.current) return;
    const audio = audioRef.current;

    const requestId = ++playRequestId.current;

    if (currentSong?.id !== song.id) {
      isChangingSong.current = true;
      setCurrentSong(song);
      setIsPlaying(false);
      setIsLoading(true);
      setCurrentTime(0);
      setDuration(0);

      // Properly stop current playback
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (err) {
        console.error('Error stopping playback:', err);
      }

      // Clear and set new source
      audio.src = '';
      audio.load();
      
      // Small delay to ensure previous audio is cleared
      setTimeout(() => {
        if (requestId !== playRequestId.current) return;
        
        audio.src = song.audioUrl;
        audio.load();

        const tryPlay = async (attempt = 1) => {
          if (requestId !== playRequestId.current) {
            isChangingSong.current = false;
            return;
          }
          
          try {
            await audio.play();
            if (requestId === playRequestId.current) {
              setIsPlaying(true);
              isChangingSong.current = false;
            }
          } catch (err: any) {
            if (requestId !== playRequestId.current) {
              isChangingSong.current = false;
              return;
            }
            
            // Handle common playback errors
            if (err?.name === 'AbortError' && attempt < 3) {
              setTimeout(() => tryPlay(attempt + 1), 100);
              return;
            }
            
            if (err?.name === 'NotAllowedError') {
              console.warn('Playback not allowed - user interaction required');
              setIsLoading(false);
              isChangingSong.current = false;
              return;
            }
            
            console.error('Failed to play:', err);
            setIsPlaying(false);
            setIsLoading(false);
            isChangingSong.current = false;
          }
        };

        // Wait for canplay event before attempting playback
        const handleCanPlayOnce = () => {
          audio.removeEventListener('canplay', handleCanPlayOnce);
          tryPlay();
        };
        
        audio.addEventListener('canplay', handleCanPlayOnce);
        
        // Fallback timeout
        setTimeout(() => {
          audio.removeEventListener('canplay', handleCanPlayOnce);
          if (requestId === playRequestId.current && !isPlaying) {
            tryPlay();
          }
        }, 3000);
      }, 50);
    } else {
      togglePlay();
    }
  };

  const togglePlay = async () => {
    if (!audioRef.current || !currentSong || isChangingSong.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setIsLoading(false);
      } catch (err: any) {
        if (err?.name === 'NotAllowedError') {
          console.warn('Playback not allowed - user interaction required');
        } else {
          console.error('Failed to play:', err);
        }
        setIsPlaying(false);
        setIsLoading(false);
      }
    }
  };

  const seekTo = (time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const setVolume = (newVolume: number) => {
    if (!audioRef.current) return;
    audioRef.current.volume = newVolume;
    setVolumeState(newVolume);
  };

  const playNext = () => {
    if (queue.length > 0) {
      const currentIndex = queue.findIndex(s => s.id === currentSong?.id);
      let nextIndex: number;
      
      if (isShuffle) {
        // Generate random index different from current
        do {
          nextIndex = Math.floor(Math.random() * queue.length);
        } while (nextIndex === currentIndex && queue.length > 1);
      } else {
        nextIndex = (currentIndex + 1) % queue.length;
      }
      
      playSong(queue[nextIndex]);
    }
  };

  const playPrevious = () => {
    if (queue.length > 0) {
      const currentIndex = queue.findIndex(s => s.id === currentSong?.id);
      let prevIndex: number;
      
      if (isShuffle) {
        // Generate random index different from current
        do {
          prevIndex = Math.floor(Math.random() * queue.length);
        } while (prevIndex === currentIndex && queue.length > 1);
      } else {
        prevIndex = currentIndex - 1 < 0 ? queue.length - 1 : currentIndex - 1;
      }
      
      playSong(queue[prevIndex]);
    }
  };

  const addToQueue = (song: Song) => {
    setQueue(prev => [...prev, song]);
  };

  const toggleShuffle = () => {
    setIsShuffle(prev => !prev);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        isLoading,
        currentTime,
        duration,
        volume,
        queue,
        isShuffle,
        playSong,
        togglePlay,
        seekTo,
        setVolume,
        playNext,
        playPrevious,
        addToQueue,
        toggleShuffle,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used within PlayerProvider');
  return context;
};
