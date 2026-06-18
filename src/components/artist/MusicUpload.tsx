import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Music } from "lucide-react";

interface MusicUploadProps {
  artistId: string;
}

export const MusicUpload = ({ artistId }: MusicUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    audioFile: null as File | null,
    coverFile: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'audio' | 'cover') => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ 
        ...prev, 
        [type === 'audio' ? 'audioFile' : 'coverFile']: file 
      }));
    }
  };

  const uploadFile = async (file: File, bucket: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.audioFile || !formData.title) {
      toast.error("Please provide at least a title and audio file");
      return;
    }

    setUploading(true);

    try {
      // Upload audio file
      const audioUrl = await uploadFile(formData.audioFile, 'audio-files');
      
      // Upload cover if provided
      let coverUrl = null;
      if (formData.coverFile) {
        coverUrl = await uploadFile(formData.coverFile, 'cover-images');
      }

      // Create song record
      const { error: insertError } = await supabase
        .from("songs" as any)
        .insert({
          artist_id: artistId,
          title: formData.title,
          genre: formData.genre || null,
          audio_url: audioUrl,
          cover_url: coverUrl,
        });

      if (insertError) throw insertError;

      toast.success("Song uploaded successfully!");
      
      // Reset form
      setFormData({
        title: "",
        genre: "",
        audioFile: null,
        coverFile: null,
      });
      
      // Reset file inputs
      const inputs = document.querySelectorAll('input[type="file"]');
      inputs.forEach(input => ((input as HTMLInputElement).value = ''));
      
    } catch (error: any) {
      console.error("Error uploading song:", error);
      toast.error(error.message || "Failed to upload song");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="p-6 bg-card/50">
      <div className="flex items-center gap-2 mb-6">
        <Music className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Upload New Track</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Song Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter song title"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="genre">Genre</Label>
          <Input
            id="genre"
            value={formData.genre}
            onChange={(e) => setFormData(prev => ({ ...prev, genre: e.target.value }))}
            placeholder="e.g., Pop, Rock, Hip-Hop"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="audio">Audio File *</Label>
          <div className="flex items-center gap-2">
            <Input
              id="audio"
              type="file"
              accept="audio/*"
              onChange={(e) => handleFileChange(e, 'audio')}
              required
            />
            {formData.audioFile && (
              <span className="text-sm text-muted-foreground">{formData.audioFile.name}</span>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="cover">Cover Image</Label>
          <div className="flex items-center gap-2">
            <Input
              id="cover"
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange(e, 'cover')}
            />
            {formData.coverFile && (
              <span className="text-sm text-muted-foreground">{formData.coverFile.name}</span>
            )}
          </div>
        </div>

        <Button type="submit" disabled={uploading} className="w-full">
          <Upload className="h-4 w-4 mr-2" />
          {uploading ? "Uploading..." : "Upload Song"}
        </Button>
      </form>
    </Card>
  );
};
