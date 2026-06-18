import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MusicUpload } from "@/components/artist/MusicUpload";
import { Analytics } from "@/components/artist/Analytics";
import { IncomeTracker } from "@/components/artist/IncomeTracker";
import { toast } from "sonner";

const ArtistDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [artistProfile, setArtistProfile] = useState<any>(null);

  useEffect(() => {
    checkArtistAccess();
  }, []);

  const checkArtistAccess = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      // Check if user has artist role
      const { data: roleData, error: roleError } = await supabase
        .from("user_roles")
        .select("*")
        .eq("user_id", user.id)
        .eq("role", "artist")
        .single();

      if (roleError || !roleData) {
        toast.error("You need artist access to view this page");
        navigate("/");
        return;
      }

      // Get artist profile
      const { data: artistData, error: artistError } = await supabase
        .from("artists" as any)
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (artistError) {
        console.error("Error fetching artist profile:", artistError);
      }

      // If no artist profile exists, create one
      if (!artistData) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("full_name, email")
          .eq("id", user.id)
          .single();

        const { data: newArtistData, error: createError } = await supabase
          .from("artists" as any)
          .insert({
            user_id: user.id,
            name: profileData?.full_name || profileData?.email || "Artist",
          })
          .select()
          .single();

        if (createError) {
          console.error("Error creating artist profile:", createError);
          toast.error("Failed to create artist profile");
          navigate("/");
          return;
        }

        setArtistProfile(newArtistData);
      } else {
        setArtistProfile(artistData);
      }
    } catch (error) {
      console.error("Error checking artist access:", error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse text-muted-foreground">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Artist Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your music, track performance, and monitor earnings
        </p>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="bg-card/50">
          <TabsTrigger value="upload">Upload Music</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
        </TabsList>

        <TabsContent value="upload">
          <MusicUpload artistId={artistProfile?.id} />
        </TabsContent>

        <TabsContent value="analytics">
          <Analytics artistId={artistProfile?.id} />
        </TabsContent>

        <TabsContent value="income">
          <IncomeTracker artistId={artistProfile?.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ArtistDashboard;
