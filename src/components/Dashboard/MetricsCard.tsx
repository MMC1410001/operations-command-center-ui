import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  variant?: "default" | "blueberry" | "raspberry" | "success" | "warning" | "critical";
}

export const MetricsCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend,
  variant = "default" 
}: MetricsCardProps) => {
  const variantStyles = {
    default: "border-l-4 border-l-primary",
    blueberry: "border-l-4 border-l-blueberry bg-blueberry/5",
    raspberry: "border-l-4 border-l-raspberry bg-raspberry/5",
    success: "border-l-4 border-l-success bg-success/5",
    warning: "border-l-4 border-l-warning bg-warning/5",
    critical: "border-l-4 border-l-critical bg-critical/5",
  };

  const iconStyles = {
    default: "text-primary",
    blueberry: "text-blueberry",
    raspberry: "text-raspberry",
    success: "text-success",
    warning: "text-warning",
    critical: "text-critical",
  };

  return (
    <Card className={cn("p-6 transition-all hover:shadow-lg", variantStyles[variant])}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mb-1">{value}</h3>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <div className={cn(
              "inline-flex items-center gap-1 text-xs font-medium mt-2 px-2 py-1 rounded-full",
              trend.value >= 0 ? "bg-success/10 text-success" : "bg-critical/10 text-critical"
            )}>
              <span>{trend.value > 0 ? "↑" : "↓"} {Math.abs(trend.value)}%</span>
              <span className="text-muted-foreground">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-xl bg-muted/50", iconStyles[variant])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
};
