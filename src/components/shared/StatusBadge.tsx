import { useLanguage } from "@/contexts/LanguageContext";
import { Badge } from "@/components/ui/badge";
import { Clock, UserCheck, Loader, CheckCircle } from "lucide-react";

type Status = "pending" | "assigned" | "inProgress" | "resolved";

interface StatusBadgeProps {
  status: Status;
  size?: "sm" | "md";
}

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const { t } = useLanguage();

  const config = {
    pending: {
      label: t("pending"),
      icon: Clock,
      className: "bg-warning/10 text-warning border-warning/30"
    },
    assigned: {
      label: t("assigned"),
      icon: UserCheck,
      className: "bg-primary/10 text-primary border-primary/30"
    },
    inProgress: {
      label: t("inProgress"),
      icon: Loader,
      className: "bg-accent/50 text-accent-foreground border-accent"
    },
    resolved: {
      label: t("resolved"),
      icon: CheckCircle,
      className: "bg-success/10 text-success border-success/30"
    }
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <Badge 
      variant="outline" 
      className={`${className} ${size === "sm" ? "text-xs px-2 py-0.5" : ""} gap-1`}
    >
      <Icon className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
      {label}
    </Badge>
  );
}