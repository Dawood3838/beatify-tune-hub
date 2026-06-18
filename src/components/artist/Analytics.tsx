import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Eye, Heart, Play, TrendingUp } from "lucide-react";

interface AnalyticsProps {
  artistId: string;
}

interface SongStats {
  id: string;
  title: string;
  views: number;
  likes: number;
  streams: number;
  cover_url: string | null;
}

export const Analytics = ({ artistId }: AnalyticsProps) => {
  const [songs, setSongs] = useState<SongStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [totals, setTotals] = useState({
    totalViews: 0,
    totalLikes: 0,
    totalStreams: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, [artistId]);

  const fetchAnalytics = async () => {
    try {
      const { data, error } = await (supabase as any)
        .from("songs" as any)
        .select("id, title, views, likes, streams, cover_url")
        .eq("artist_id", artistId)
        .order("views", { ascending: false });

      if (error) throw error;

      setSongs(data || []);

      // Calculate totals
      const totalViews = data?.reduce((sum, song) => sum + (song.views || 0), 0) || 0;
      const totalLikes = data?.reduce((sum, song) => sum + (song.likes || 0), 0) || 0;
      const totalStreams = data?.reduce((sum, song) => sum + (song.streams || 0), 0) || 0;

      setTotals({ totalViews, totalLikes, totalStreams });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-muted-foreground">Loading analytics...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Views</p>
              <p className="text-3xl font-bold text-foreground">{totals.totalViews.toLocaleString()}</p>
            </div>
            <Eye className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card className="p-6 bg-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Likes</p>
              <p className="text-3xl font-bold text-foreground">{totals.totalLikes.toLocaleString()}</p>
            </div>
            <Heart className="h-8 w-8 text-destructive" />
          </div>
        </Card>

        <Card className="p-6 bg-card/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Streams</p>
              <p className="text-3xl font-bold text-foreground">{totals.totalStreams.toLocaleString()}</p>
            </div>
            <Play className="h-8 w-8 text-accent" />
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-card/50">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold text-foreground">Song Performance</h3>
        </div>

        {songs.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No songs uploaded yet</p>
        ) : (
          <div className="space-y-4">
            {songs.map((song) => (
              <div key={song.id} className="flex items-center gap-4 p-4 bg-background/50 rounded-lg">
                {song.cover_url ? (
                  <img src={song.cover_url} alt={song.title} className="h-16 w-16 rounded object-cover" />
                ) : (
                  <div className="h-16 w-16 bg-muted rounded flex items-center justify-center">
                    <Play className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
                
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{song.title}</h4>
                  <div className="flex gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {song.views || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="h-3 w-3" /> {song.likes || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Play className="h-3 w-3" /> {song.streams || 0}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
