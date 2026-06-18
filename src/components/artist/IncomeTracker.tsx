import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { DollarSign, TrendingUp } from "lucide-react";
import { format } from "date-fns";

interface IncomeTrackerProps {
  artistId: string;
}

interface Earning {
  id: string;
  amount: number;
  earned_at: string;
  description: string | null;
  song_id: string | null;
}

export const IncomeTracker = ({ artistId }: IncomeTrackerProps) => {
  const [earnings, setEarnings] = useState<Earning[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    fetchEarnings();
  }, [artistId]);

  const fetchEarnings = async () => {
    try {
      const { data, error } = await (supabase as any)
        .from("earnings" as any)
        .select("*")
        .eq("artist_id", artistId)
        .order("earned_at", { ascending: false });

      if (error) throw error;

      setEarnings(data || []);
      
      const total = data?.reduce((sum, earning) => sum + Number(earning.amount), 0) || 0;
      setTotalEarnings(total);
    } catch (error) {
      console.error("Error fetching earnings:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-muted-foreground">Loading earnings...</div>;
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-primary">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-primary-foreground/80 mb-1">Total Earnings</p>
            <p className="text-4xl font-bold text-primary-foreground">
              ${totalEarnings.toFixed(2)}
            </p>
          </div>
          <DollarSign className="h-12 w-12 text-primary-foreground/80" />
        </div>
      </Card>

      <Card className="p-6 bg-card/50">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h3 className="text-xl font-bold text-foreground">Recent Earnings</h3>
        </div>

        {earnings.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No earnings recorded yet</p>
        ) : (
          <div className="space-y-3">
            {earnings.map((earning) => (
              <div 
                key={earning.id} 
                className="flex items-center justify-between p-4 bg-background/50 rounded-lg"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    ${Number(earning.amount).toFixed(2)}
                  </p>
                  {earning.description && (
                    <p className="text-sm text-muted-foreground">{earning.description}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(new Date(earning.earned_at), "MMM dd, yyyy 'at' h:mm a")}
                  </p>
                </div>
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
