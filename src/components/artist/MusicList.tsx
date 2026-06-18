import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Eye, Heart, Play } from "lucide-react";

interface MusicListProps {
  artistId: string;
  onUpdate: () => void;
}

export function MusicList({ artistId, onUpdate }: MusicListProps) {
  const { toast } = useToast();
  const [songs, setSongs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSongs();
  }, [artistId]);

  const loadSongs = async () => {
    try {
      const { data, error } = await supabase
        .from("songs" as any)
        .select("*")
        .eq("artist_id", artistId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setSongs(data || []);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const deleteSong = async (songId: string) => {
    if (!confirm("Are you sure you want to delete this song?")) return;

    try {
      const { error } = await supabase.from("songs" as any).delete().eq("id", songId);
      if (error) throw error;

      toast({ title: "Success", description: "Song deleted successfully" });
      loadSongs();
      onUpdate();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Music</CardTitle>
        <CardDescription>Manage your uploaded tracks</CardDescription>
      </CardHeader>
      <CardContent>
        {songs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No songs uploaded yet. Upload your first track!
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead className="text-center">
                  <Play className="h-4 w-4 inline" /> Streams
                </TableHead>
                <TableHead className="text-center">
                  <Eye className="h-4 w-4 inline" /> Views
                </TableHead>
                <TableHead className="text-center">
                  <Heart className="h-4 w-4 inline" /> Likes
                </TableHead>
                <TableHead>Release Date</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {songs.map((song) => (
                <TableRow key={song.id}>
                  <TableCell className="font-medium">{song.title}</TableCell>
                  <TableCell>{song.genre || "N/A"}</TableCell>
                  <TableCell className="text-center">{song.streams || 0}</TableCell>
                  <TableCell className="text-center">{song.views || 0}</TableCell>
                  <TableCell className="text-center">{song.likes || 0}</TableCell>
                  <TableCell>{new Date(song.release_date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteSong(song.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
