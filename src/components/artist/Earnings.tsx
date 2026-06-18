import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";

interface EarningsProps {
  artistId: string;
}

export function Earnings({ artistId }: EarningsProps) {
  const [earnings, setEarnings] = useState<any[]>([]);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    loadEarnings();
  }, [artistId]);

  const loadEarnings = async () => {
    try {
      const { data } = await (supabase as any)
        .from("earnings" as any)
        .select(`
          *,
          songs (title)
        `)
        .eq("artist_id", artistId)
        .order("earned_at", { ascending: false });

      setEarnings(data || []);
      const total = data?.reduce((sum, e) => sum + Number(e.amount), 0) || 0;
      setTotalEarnings(total);
    } catch (error) {
      console.error("Error loading earnings:", error);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Earnings Overview</CardTitle>
          <CardDescription>Track your income from streams and sales</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold mb-6">${totalEarnings.toFixed(2)}</div>

          {earnings.length === 0 ? (
            <p className="text-muted-foreground">No earnings recorded yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Song</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {earnings.map((earning) => (
                  <TableRow key={earning.id}>
                    <TableCell>{new Date(earning.earned_at).toLocaleDateString()}</TableCell>
                    <TableCell>{earning.songs?.title || "N/A"}</TableCell>
                    <TableCell>{earning.description || "Stream earnings"}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${Number(earning.amount).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
