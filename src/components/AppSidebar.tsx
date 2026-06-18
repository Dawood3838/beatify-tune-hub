import { Home, Search, Library, Plus, LogOut, Music, Shield, MessageSquare, Inbox, Mic } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

  const mainItems = [
    { title: "Home", url: "/", icon: Home },
    { title: "Search", url: "/search", icon: Search },
    { title: "Your Library", url: "/library", icon: Library },
    { title: "Podcasts", url: "/podcasts", icon: Mic },
    { title: "Inbox", url: "/inbox", icon: Inbox },
    { title: "Support", url: "/complaints", icon: MessageSquare },
  ];

export function AppSidebar() {
  const navigate = useNavigate();
  const [isArtist, setIsArtist] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    checkArtistRole();
  }, []);

  const checkArtistRole = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);

      if (roles) {
        setIsArtist(roles.some(r => r.role === 'artist'));
        setIsAdmin(roles.some(r => r.role === 'admin'));
      }
    } catch (error) {
      console.error("Error checking roles:", error);
    }
  };

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Failed to sign out");
    } else {
      toast.success("Signed out successfully");
      navigate("/auth");
    }
  };

  const handleCreatePlaylist = () => {
    navigate("/library");
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="bg-background border-r border-border">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <Music2 className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Beatify
          </h1>
        </div>

        <SidebarGroup>
          <SidebarGroupContent className="mt-4">
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-6 py-3 transition-colors ${
                          isActive
                            ? "text-primary bg-secondary/50"
                            : "text-muted-foreground hover:text-foreground"
                        }`
                      }
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              
              {isArtist && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to="/artist-dashboard"
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-6 py-3 transition-colors ${
                          isActive
                            ? "text-primary bg-secondary/50"
                            : "text-muted-foreground hover:text-foreground"
                        }`
                      }
                    >
                      <Music className="w-5 h-5" />
                      <span>Artist Dashboard</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}

              {isAdmin && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to="/admin-dashboard"
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-6 py-3 transition-colors ${
                          isActive
                            ? "text-primary bg-secondary/50"
                            : "text-muted-foreground hover:text-foreground"
                        }`
                      }
                    >
                      <Shield className="w-5 h-5" />
                      <span>Admin Dashboard</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-auto border-t border-border p-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3"
            onClick={handleCreatePlaylist}
          >
            <Plus className="w-5 h-5" />
            <span>Create Playlist</span>
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground"
            onClick={handleSignOut}
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
