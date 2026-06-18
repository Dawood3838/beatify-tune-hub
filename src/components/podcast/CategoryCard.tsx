import { Link } from "react-router-dom";
import { 
  Cpu, Laugh, Newspaper, GraduationCap, Briefcase, Heart, Music, Trophy, Mic 
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PodcastCategory } from "@/hooks/usePodcasts";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Laugh,
  Newspaper,
  GraduationCap,
  Briefcase,
  Heart,
  Music,
  Trophy,
};

const colorMap: Record<string, string> = {
  Technology: "from-blue-500 to-cyan-500",
  Comedy: "from-yellow-500 to-orange-500",
  News: "from-red-500 to-pink-500",
  Education: "from-green-500 to-emerald-500",
  Business: "from-purple-500 to-indigo-500",
  Health: "from-rose-500 to-red-500",
  Music: "from-violet-500 to-purple-500",
  Sports: "from-amber-500 to-yellow-500",
};

interface CategoryCardProps {
  category: PodcastCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = category.icon ? iconMap[category.icon] || Mic : Mic;
  const gradient = colorMap[category.name] || "from-primary to-accent";

  return (
    <Link
      to={`/podcasts?category=${category.id}`}
      className="group relative overflow-hidden rounded-xl p-6 transition-all hover:scale-105 hover:shadow-lg"
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", gradient)} />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
      
      <div className="relative z-10">
        <Icon className="w-10 h-10 text-white mb-3" />
        <h3 className="text-lg font-bold text-white">{category.name}</h3>
        {category.description && (
          <p className="text-sm text-white/80 mt-1 line-clamp-2">{category.description}</p>
        )}
      </div>
    </Link>
  );
}
