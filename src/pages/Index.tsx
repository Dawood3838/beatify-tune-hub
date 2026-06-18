import { useState, useEffect } from "react";
import { AlbumCard } from "@/components/AlbumCard";
import { SongRow } from "@/components/SongRow";
import { mockAlbums, mockSongs, Album } from "@/data/mockData";
import { usePlayer } from "@/contexts/PlayerContext";

const Index = () => {
  const { playSong, addToQueue } = usePlayer();

  const handleAlbumPlay = (album: Album) => {
    if (album.songs.length > 0) {
      playSong(album.songs[0]);
      album.songs.forEach(song => addToQueue(song));
    }
  };

  useEffect(() => {
    mockSongs.forEach(song => addToQueue(song));
  }, []);

  return (
    <div className="container mx-auto px-6 py-8">
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Explore Albums</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {mockAlbums.map((album) => (
            <AlbumCard key={album.id} album={album} onPlay={handleAlbumPlay} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-foreground mb-6">All Songs</h2>
        <div className="bg-card/50 rounded-lg overflow-hidden">
          <div className="grid grid-cols-[auto,2fr,1fr,1fr,auto] gap-4 px-4 py-3 border-b border-border text-sm text-muted-foreground font-medium">
            <div className="w-10">#</div>
            <div>Title</div>
            <div>Album</div>
            <div>Genre</div>
            <div>Duration</div>
          </div>
          <div className="divide-y divide-border/50">
            {mockSongs.map((song, index) => (
              <SongRow key={song.id} song={song} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
