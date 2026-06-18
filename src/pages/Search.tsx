import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockSongs, genres } from "@/data/mockData";
import { SongRow } from "@/components/SongRow";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredSongs = mockSongs.filter((song) => {
    const matchesSearch =
      searchQuery === "" ||
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.album.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGenre = selectedGenre === "All" || song.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Search</h1>

      <div className="flex gap-4 mb-8">
        <div className="relative flex-1 max-w-2xl">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for songs, artists, or albums..."
            className="pl-10"
          />
        </div>

        <Select value={selectedGenre} onValueChange={setSelectedGenre}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Genre" />
          </SelectTrigger>
          <SelectContent>
            {genres.map((genre) => (
              <SelectItem key={genre} value={genre}>
                {genre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredSongs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No songs found matching your search</p>
        </div>
      ) : (
        <div className="bg-card/50 rounded-lg overflow-hidden">
          <div className="grid grid-cols-[auto,2fr,1fr,1fr,auto] gap-4 px-4 py-3 border-b border-border text-sm text-muted-foreground font-medium">
            <div className="w-10">#</div>
            <div>Title</div>
            <div>Album</div>
            <div>Genre</div>
            <div>Duration</div>
          </div>
          <div className="divide-y divide-border/50">
            {filteredSongs.map((song, index) => (
              <SongRow key={song.id} song={song} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
