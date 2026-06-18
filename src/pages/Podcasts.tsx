import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Mic } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PodcastCard } from "@/components/podcast/PodcastCard";
import { CategoryCard } from "@/components/podcast/CategoryCard";
import { 
  useCategories, 
  usePodcasts, 
  useFollowedPodcasts, 
  useRecentlyPlayedPodcasts,
  useSearchPodcasts 
} from "@/hooks/usePodcasts";
import { Skeleton } from "@/components/ui/skeleton";

export default function Podcasts() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("category") || undefined;
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories, isLoading: loadingCategories } = useCategories();
  const { data: podcasts, isLoading: loadingPodcasts } = usePodcasts(categoryId);
  const { data: followedPodcasts } = useFollowedPodcasts();
  const { data: recentlyPlayed } = useRecentlyPlayedPodcasts();
  const { data: searchResults } = useSearchPodcasts(searchQuery);

  const selectedCategory = categories?.find(c => c.id === categoryId);

  return (
    <div className="p-6 pb-32 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Mic className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Podcasts</h1>
            <p className="text-muted-foreground">Discover and listen to amazing podcasts</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search podcasts and episodes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-card border-border"
        />
      </div>

      {/* Search Results */}
      {searchQuery && searchResults && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Search Results</h2>
          {searchResults.podcasts.length === 0 && searchResults.episodes.length === 0 ? (
            <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
          ) : (
            <>
              {searchResults.podcasts.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-6">
                  {searchResults.podcasts.map((podcast) => (
                    <PodcastCard key={podcast.id} podcast={podcast} />
                  ))}
                </div>
              )}
              {searchResults.episodes.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-lg font-medium mb-2">Episodes</h3>
                  {searchResults.episodes.map((episode) => (
                    <a
                      key={episode.id}
                      href={`/podcasts/episode/${episode.id}`}
                      className="block p-4 rounded-lg bg-card hover:bg-secondary/50 transition-colors"
                    >
                      <h4 className="font-medium">{episode.title}</h4>
                      <p className="text-sm text-muted-foreground">{episode.podcast?.title}</p>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {!searchQuery && (
        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="browse">Browse</TabsTrigger>
            <TabsTrigger value="following">Following</TabsTrigger>
            <TabsTrigger value="recent">Recently Played</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-8">
            {/* Categories */}
            {!categoryId && (
              <section>
                <h2 className="text-xl font-semibold mb-4">Categories</h2>
                {loadingCategories ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {[...Array(8)].map((_, i) => (
                      <Skeleton key={i} className="h-32 rounded-xl" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {categories?.map((category) => (
                      <CategoryCard key={category.id} category={category} />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Selected Category or All Podcasts */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">
                  {selectedCategory ? selectedCategory.name : "All Podcasts"}
                </h2>
                {categoryId && (
                  <a href="/podcasts" className="text-primary hover:underline text-sm">
                    View all categories
                  </a>
                )}
              </div>
              
              {loadingPodcasts ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="space-y-3">
                      <Skeleton className="aspect-square rounded-lg" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  ))}
                </div>
              ) : podcasts?.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Mic className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No podcasts available yet</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {podcasts?.map((podcast) => (
                    <PodcastCard key={podcast.id} podcast={podcast} />
                  ))}
                </div>
              )}
            </section>
          </TabsContent>

          <TabsContent value="following">
            <h2 className="text-xl font-semibold mb-4">Your Podcasts</h2>
            {!followedPodcasts || followedPodcasts.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Mic className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>You haven't followed any podcasts yet</p>
                <p className="text-sm mt-2">Browse and follow podcasts to see them here</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {followedPodcasts.map((podcast) => (
                  <PodcastCard key={podcast.id} podcast={podcast} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="recent">
            <h2 className="text-xl font-semibold mb-4">Recently Played</h2>
            {!recentlyPlayed || recentlyPlayed.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Mic className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No recently played episodes</p>
                <p className="text-sm mt-2">Start listening to see your history here</p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentlyPlayed.map((item: any) => (
                  <a
                    key={item.id}
                    href={`/podcasts/episode/${item.episode?.id}`}
                    className="flex items-center gap-4 p-4 rounded-lg bg-card hover:bg-secondary/50 transition-colors"
                  >
                    {item.episode?.podcast?.cover_url && (
                      <img
                        src={item.episode.podcast.cover_url}
                        alt=""
                        className="w-12 h-12 rounded object-cover"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{item.episode?.title}</h4>
                      <p className="text-sm text-muted-foreground truncate">
                        {item.episode?.podcast?.title}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(item.played_at).toLocaleDateString()}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
