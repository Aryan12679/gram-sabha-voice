import { useEffect, useState } from "react";
import { LucideIcon } from "lucide-react";

interface LiveCounterProps {
  icon: LucideIcon;
  value: number;
  label: string;
  color?: "primary" | "success" | "warning" | "emergency";
  animate?: boolean;
}

export function LiveCounter({ icon: Icon, value, label, color = "primary", animate = true }: LiveCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!animate) {
      setDisplayValue(value);
      return;
    }

    const duration = 1500;
    const steps = 30;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, animate]);

  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    emergency: "bg-emergency/10 text-emergency"
  };

  return (
    <div className="flex flex-col items-center p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${colorClasses[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-2xl md:text-3xl font-bold text-foreground tabular-nums">
        {displayValue.toLocaleString()}
      </span>
      <span className="text-sm text-muted-foreground text-center">{label}</span>
    </div>
  );
}