import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Music } from "lucide-react";

interface UploadMusicProps {
  artistId: string;
  onUploadSuccess: () => void;
}

export function UploadMusic({ artistId, onUploadSuccess }: UploadMusicProps) {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    audioFile: null as File | null,
    coverFile: null as File | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.audioFile) {
      toast({ title: "Error", description: "Please select an audio file", variant: "destructive" });
      return;
    }

    setUploading(true);
    try {
      // Upload audio file
      const audioFileName = `${Date.now()}_${formData.audioFile.name}`;
      const { data: audioData, error: audioError } = await supabase.storage
        .from("audio-files")
        .upload(audioFileName, formData.audioFile);

      if (audioError) throw audioError;

      // Upload cover image if provided
      let coverUrl = null;
      if (formData.coverFile) {
        const coverFileName = `${Date.now()}_${formData.coverFile.name}`;
        const { data: coverData, error: coverError } = await supabase.storage
          .from("cover-images")
          .upload(coverFileName, formData.coverFile);

        if (coverError) throw coverError;

        const { data: coverUrlData } = supabase.storage
          .from("cover-images")
          .getPublicUrl(coverData.path);
        coverUrl = coverUrlData.publicUrl;
      }

      // Get public URL for audio
      const { data: audioUrlData } = supabase.storage
        .from("audio-files")
        .getPublicUrl(audioData.path);

      // Create song record
      const { error: songError } = await supabase.from("songs" as any).insert({
        artist_id: artistId,
        title: formData.title,
        genre: formData.genre,
        audio_url: audioUrlData.publicUrl,
        cover_url: coverUrl,
      });

      if (songError) throw songError;

      toast({ title: "Success", description: "Music uploaded successfully!" });
      setFormData({ title: "", genre: "", audioFile: null, coverFile: null });
      onUploadSuccess();
    } catch (error: any) {
      console.error("Upload error:", error);
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload New Music
        </CardTitle>
        <CardDescription>Share your latest track with the world</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Song Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter song title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Genre</Label>
            <Input
              id="genre"
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
              placeholder="e.g., Pop, Rock, Hip-Hop"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="audio">Audio File (MP3, WAV)</Label>
            <Input
              id="audio"
              type="file"
              accept="audio/*"
              onChange={(e) => setFormData({ ...formData, audioFile: e.target.files?.[0] || null })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cover">Cover Image (Optional)</Label>
            <Input
              id="cover"
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, coverFile: e.target.files?.[0] || null })}
            />
          </div>

          <Button type="submit" disabled={uploading} className="w-full">
            {uploading ? "Uploading..." : "Upload Music"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
