import { useState } from "react";
import { Music } from "lucide-react";
import { Card } from "@/components/ui/card";
import { mockSongs, genres, Song } from "@/data/mockData";
import { usePlayer } from "@/contexts/PlayerContext";
import { SongRow } from "@/components/SongRow";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Library = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const { playSong } = usePlayer();

  const filteredSongs = mockSongs.filter(
    (song) => selectedGenre === "All" || song.genre === selectedGenre
  );

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Library</h1>
        <p className="text-muted-foreground">Browse your music collection</p>
      </div>

      <div className="flex items-center gap-4">
        <label className="text-sm font-medium">Filter by Genre:</label>
        <Select value={selectedGenre} onValueChange={setSelectedGenre}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Genres</SelectItem>
            {genres.map((genre) => (
              <SelectItem key={genre} value={genre}>
                {genre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Music className="w-5 h-5" />
          All Songs
        </h2>
        <div className="space-y-2">
          {filteredSongs.map((song, index) => (
            <SongRow key={song.id} song={song} index={index} />
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Library;
