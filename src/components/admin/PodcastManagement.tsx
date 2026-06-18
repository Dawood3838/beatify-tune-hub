import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Upload, Mic, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useCategories, usePodcasts, useEpisodes, type Podcast, type Episode } from "@/hooks/usePodcasts";

export function PodcastManagement() {
  const [selectedPodcast, setSelectedPodcast] = useState<Podcast | null>(null);

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mic className="w-5 h-5" />
          Podcast Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="podcasts">
          <TabsList className="mb-4">
            <TabsTrigger value="podcasts">Podcasts</TabsTrigger>
            <TabsTrigger value="episodes">Episodes</TabsTrigger>
          </TabsList>

          <TabsContent value="podcasts">
            <PodcastsList onSelect={setSelectedPodcast} />
          </TabsContent>

          <TabsContent value="episodes">
            <EpisodesList selectedPodcast={selectedPodcast} onSelectPodcast={setSelectedPodcast} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function PodcastsList({ onSelect }: { onSelect: (p: Podcast | null) => void }) {
  const queryClient = useQueryClient();
  const { data: podcasts, isLoading } = usePodcasts();
  const { data: categories } = useCategories();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPodcast, setEditingPodcast] = useState<Podcast | null>(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    author_name: "",
    category_id: "",
    is_premium: false,
    cover_url: "",
  });

  const resetForm = () => {
    setForm({ title: "", description: "", author_name: "", category_id: "", is_premium: false, cover_url: "" });
    setEditingPodcast(null);
  };

  const handleEdit = (podcast: Podcast) => {
    setEditingPodcast(podcast);
    setForm({
      title: podcast.title,
      description: podcast.description || "",
      author_name: podcast.author_name || "",
      category_id: podcast.category_id || "",
      is_premium: podcast.is_premium,
      cover_url: podcast.cover_url || "",
    });
    setIsDialogOpen(true);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}.${ext}`;
      
      const { error: uploadError } = await supabase.storage
        .from("podcast-covers")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("podcast-covers")
        .getPublicUrl(fileName);

      setForm(prev => ({ ...prev, cover_url: publicUrl }));
      toast.success("Cover uploaded!");
    } catch (error) {
      toast.error("Failed to upload cover");
    } finally {
      setUploading(false);
    }
  };

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (editingPodcast) {
        const { error } = await supabase
          .from("podcasts")
          .update(form)
          .eq("id", editingPodcast.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("podcasts")
          .insert(form);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["podcasts"] });
      toast.success(editingPodcast ? "Podcast updated!" : "Podcast created!");
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast.error("Failed to save podcast");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("podcasts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["podcasts"] });
      toast.success("Podcast deleted");
    },
    onError: () => {
      toast.error("Failed to delete podcast");
    },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-muted-foreground">
          {podcasts?.length || 0} podcasts
        </p>
        <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              Add Podcast
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingPodcast ? "Edit Podcast" : "Add New Podcast"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Title</Label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Podcast title"
                />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Podcast description"
                />
              </div>
              <div>
                <Label>Author Name</Label>
                <Input
                  value={form.author_name}
                  onChange={(e) => setForm(prev => ({ ...prev, author_name: e.target.value }))}
                  placeholder="Author name"
                />
              </div>
              <div>
                <Label>Category</Label>
                <Select value={form.category_id} onValueChange={(v) => setForm(prev => ({ ...prev, category_id: v }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories?.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Cover Image</Label>
                <div className="flex gap-2 items-center">
                  <Input type="file" accept="image/*" onChange={handleCoverUpload} disabled={uploading} />
                  {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
                </div>
                {form.cover_url && (
                  <img src={form.cover_url} alt="Cover preview" className="w-20 h-20 rounded mt-2 object-cover" />
                )}
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={form.is_premium}
                  onCheckedChange={(v) => setForm(prev => ({ ...prev, is_premium: v }))}
                />
                <Label>Premium Podcast</Label>
              </div>
              <Button onClick={() => saveMutation.mutate()} disabled={saveMutation.isPending || !form.title}>
                {saveMutation.isPending ? "Saving..." : "Save Podcast"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : (
        <div className="space-y-2">
          {podcasts?.map((podcast) => (
            <div
              key={podcast.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              {podcast.cover_url ? (
                <img src={podcast.cover_url} alt="" className="w-12 h-12 rounded object-cover" />
              ) : (
                <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">🎙️</div>
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{podcast.title}</h4>
                <p className="text-sm text-muted-foreground truncate">{podcast.author_name}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => { handleEdit(podcast); onSelect(podcast); }}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteMutation.mutate(podcast.id)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EpisodesList({ selectedPodcast, onSelectPodcast }: { selectedPodcast: Podcast | null; onSelectPodcast: (p: Podcast | null) => void }) {
  const queryClient = useQueryClient();
  const { data: podcasts } = usePodcasts();
  const { data: episodes, isLoading } = useEpisodes(selectedPodcast?.id || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEpisode, setEditingEpisode] = useState<Episode | null>(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    audio_url: "",
    duration: 0,
    episode_number: 1,
  });

  const resetForm = () => {
    setForm({ title: "", description: "", audio_url: "", duration: 0, episode_number: (episodes?.length || 0) + 1 });
    setEditingEpisode(null);
  };

  const handleEdit = (episode: Episode) => {
    setEditingEpisode(episode);
    setForm({
      title: episode.title,
      description: episode.description || "",
      audio_url: episode.audio_url,
      duration: episode.duration || 0,
      episode_number: episode.episode_number || 1,
    });
    setIsDialogOpen(true);
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const fileName = `${selectedPodcast?.id}/${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("podcast-audio")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("podcast-audio")
        .getPublicUrl(fileName);

      // Get audio duration
      const audio = new Audio();
      audio.src = URL.createObjectURL(file);
      audio.onloadedmetadata = () => {
        setForm(prev => ({ ...prev, audio_url: publicUrl, duration: Math.floor(audio.duration) }));
        URL.revokeObjectURL(audio.src);
      };

      toast.success("Audio uploaded!");
    } catch (error) {
      toast.error("Failed to upload audio");
    } finally {
      setUploading(false);
    }
  };

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!selectedPodcast) throw new Error("No podcast selected");
      
      if (editingEpisode) {
        const { error } = await supabase
          .from("episodes")
          .update(form)
          .eq("id", editingEpisode.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("episodes")
          .insert({ ...form, podcast_id: selectedPodcast.id });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["episodes", selectedPodcast?.id] });
      toast.success(editingEpisode ? "Episode updated!" : "Episode created!");
      setIsDialogOpen(false);
      resetForm();
    },
    onError: () => {
      toast.error("Failed to save episode");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("episodes").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["episodes", selectedPodcast?.id] });
      toast.success("Episode deleted");
    },
    onError: () => {
      toast.error("Failed to delete episode");
    },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Select
            value={selectedPodcast?.id || ""}
            onValueChange={(v) => onSelectPodcast(podcasts?.find(p => p.id === v) || null)}
          >
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select a podcast" />
            </SelectTrigger>
            <SelectContent>
              {podcasts?.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedPodcast && (
          <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Add Episode
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editingEpisode ? "Edit Episode" : "Add New Episode"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Title</Label>
                  <Input
                    value={form.title}
                    onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Episode title"
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Episode description"
                  />
                </div>
                <div>
                  <Label>Episode Number</Label>
                  <Input
                    type="number"
                    value={form.episode_number}
                    onChange={(e) => setForm(prev => ({ ...prev, episode_number: parseInt(e.target.value) || 1 }))}
                  />
                </div>
                <div>
                  <Label>Audio File</Label>
                  <div className="flex gap-2 items-center">
                    <Input type="file" accept="audio/*" onChange={handleAudioUpload} disabled={uploading} />
                    {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
                  </div>
                  {form.audio_url && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Duration: {Math.floor(form.duration / 60)}:{(form.duration % 60).toString().padStart(2, "0")}
                    </p>
                  )}
                </div>
                <Button onClick={() => saveMutation.mutate()} disabled={saveMutation.isPending || !form.title || !form.audio_url}>
                  {saveMutation.isPending ? "Saving..." : "Save Episode"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {!selectedPodcast ? (
        <p className="text-muted-foreground text-center py-8">Select a podcast to manage episodes</p>
      ) : isLoading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : (
        <div className="space-y-2">
          {episodes?.map((episode) => (
            <div
              key={episode.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="w-8 text-center text-muted-foreground text-sm">
                {episode.episode_number}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{episode.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {episode.duration ? `${Math.floor(episode.duration / 60)}:${(episode.duration % 60).toString().padStart(2, "0")}` : "--:--"}
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleEdit(episode)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteMutation.mutate(episode.id)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          {(!episodes || episodes.length === 0) && (
            <p className="text-muted-foreground text-center py-8">No episodes yet</p>
          )}
        </div>
      )}
    </div>
  );
}
