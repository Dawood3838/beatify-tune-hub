import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music, Eye, Heart, DollarSign } from "lucide-react";

interface ArtistStats {
  artist_id: string;
  artist_name: string;
  total_plays: number;
  total_likes: number;
  total_earnings: number;
  song_count: number;
}

export function TopArtistsStats() {
  const { toast } = useToast();
  const [stats, setStats] = useState<ArtistStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalStats, setTotalStats] = useState({
    totalArtists: 0,
    totalSongs: 0,
    totalPlays: 0,
    totalEarnings: 0,
  });

  useEffect(() => {
    fetchStats();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchStats();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch artist statistics
      const { data: artistsData, error: artistsError } = await supabase
        .from("artists" as any)
        .select(`
          id,
          name,
          songs (
            id,
            song_plays (count),
            song_likes (count)
          )
        `);

      if (artistsError) throw artistsError;

      // Fetch earnings
      const { data: earningsData, error: earningsError } = await supabase
        .from("earnings" as any)
        .select("artist_id, amount");

      if (earningsError) throw earningsError;

      // Process statistics
      const artistStats: ArtistStats[] = (artistsData || []).map((artist: any) => {
        const plays = artist.songs?.reduce((sum: number, song: any) => 
          sum + (song.song_plays?.[0]?.count || 0), 0) || 0;
        const likes = artist.songs?.reduce((sum: number, song: any) => 
          sum + (song.song_likes?.[0]?.count || 0), 0) || 0;
        const earnings = (earningsData || [])
          .filter((e: any) => e.artist_id === artist.id)
          .reduce((sum: number, e: any) => sum + e.amount, 0);

        return {
          artist_id: artist.id,
          artist_name: artist.name,
          total_plays: plays,
          total_likes: likes,
          total_earnings: earnings,
          song_count: artist.songs?.length || 0,
        };
      });

      // Sort by total plays
      artistStats.sort((a, b) => b.total_plays - a.total_plays);
      setStats(artistStats);

      // Calculate totals
      const totals = {
        totalArtists: artistStats.length,
        totalSongs: artistStats.reduce((sum, a) => sum + a.song_count, 0),
        totalPlays: artistStats.reduce((sum, a) => sum + a.total_plays, 0),
        totalEarnings: artistStats.reduce((sum, a) => sum + a.total_earnings, 0),
      };
      setTotalStats(totals);
    } catch (error) {
      console.error("Error fetching stats:", error);
      toast({
        title: "Error",
        description: "Failed to load statistics",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading statistics...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Artists</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalArtists}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Songs</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalSongs}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Plays</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalPlays.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalStats.totalEarnings.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performing Artists</CardTitle>
          <CardDescription>Ranked by total plays</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Artist Name</TableHead>
                <TableHead>Songs</TableHead>
                <TableHead>Plays</TableHead>
                <TableHead>Likes</TableHead>
                <TableHead>Earnings</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.map((artist, index) => (
                <TableRow key={artist.artist_id}>
                  <TableCell className="font-medium">#{index + 1}</TableCell>
                  <TableCell>{artist.artist_name}</TableCell>
                  <TableCell>{artist.song_count}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Eye className="mr-2 h-4 w-4 text-muted-foreground" />
                      {artist.total_plays.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Heart className="mr-2 h-4 w-4 text-muted-foreground" />
                      {artist.total_likes.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <DollarSign className="mr-2 h-4 w-4 text-muted-foreground" />
                      {artist.total_earnings.toFixed(2)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
