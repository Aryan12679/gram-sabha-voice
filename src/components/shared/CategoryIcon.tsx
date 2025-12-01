import { Droplets, Zap, Route, Heart, Trash2, GraduationCap, Wheat, HelpCircle } from "lucide-react";

type Category = "water" | "electricity" | "roads" | "health" | "sanitation" | "education" | "agriculture" | "other";

interface CategoryIconProps {
  category: Category;
  size?: "sm" | "md" | "lg";
  showBackground?: boolean;
}

export function CategoryIcon({ category, size = "md", showBackground = true }: CategoryIconProps) {
  const config: Record<Category, { icon: any; color: string; bg: string }> = {
    water: { icon: Droplets, color: "text-blue-500", bg: "bg-blue-500/10" },
    electricity: { icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    roads: { icon: Route, color: "text-gray-500", bg: "bg-gray-500/10" },
    health: { icon: Heart, color: "text-red-500", bg: "bg-red-500/10" },
    sanitation: { icon: Trash2, color: "text-green-500", bg: "bg-green-500/10" },
    education: { icon: GraduationCap, color: "text-purple-500", bg: "bg-purple-500/10" },
    agriculture: { icon: Wheat, color: "text-amber-600", bg: "bg-amber-500/10" },
    other: { icon: HelpCircle, color: "text-muted-foreground", bg: "bg-muted" }
  };

  const { icon: Icon, color, bg } = config[category];

  const sizeClasses = {
    sm: { wrapper: "w-8 h-8", icon: "w-4 h-4" },
    md: { wrapper: "w-10 h-10", icon: "w-5 h-5" },
    lg: { wrapper: "w-14 h-14", icon: "w-7 h-7" }
  };

  if (!showBackground) {
    return <Icon className={`${sizeClasses[size].icon} ${color}`} />;
  }

  return (
    <div className={`${sizeClasses[size].wrapper} rounded-lg ${bg} flex items-center justify-center`}>
      <Icon className={`${sizeClasses[size].icon} ${color}`} />
    </div>
  );
}