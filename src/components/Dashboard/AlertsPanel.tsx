import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, CheckCircle2, Clock } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info" | "success";
  title: string;
  message: string;
  timestamp: string;
  location?: string;
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "warning",
    title: "Nutrient Schedule Due",
    message: "Sekoya Pop block requires nitrogen treatment",
    timestamp: "2 hours ago",
    location: "Shivne - Block A3",
  },
  {
    id: "2",
    type: "info",
    title: "Phase Transition",
    message: "Serafina entering flowering phase",
    timestamp: "5 hours ago",
    location: "Mulshi - Block B2",
  },
  {
    id: "3",
    type: "success",
    title: "Yield Target Met",
    message: "Konza achieved 1.25 kg/plant average",
    timestamp: "1 day ago",
    location: "Mulshi - Block B1",
  },
  {
    id: "4",
    type: "critical",
    title: "Weather Alert",
    message: "Heavy rainfall expected in 24 hours",
    timestamp: "3 hours ago",
    location: "Both Locations",
  },
];

export const AlertsPanel = () => {
  const getIcon = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-4 w-4" />;
      case "warning":
        return <Clock className="h-4 w-4" />;
      case "info":
        return <Info className="h-4 w-4" />;
      case "success":
        return <CheckCircle2 className="h-4 w-4" />;
    }
  };

  const getVariant = (type: Alert["type"]) => {
    switch (type) {
      case "critical":
        return "bg-critical text-critical-foreground";
      case "warning":
        return "bg-warning text-warning-foreground";
      case "info":
        return "bg-primary text-primary-foreground";
      case "success":
        return "bg-success text-success-foreground";
    }
  };

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground">Live Alerts</h3>
        <p className="text-sm text-muted-foreground">Real-time notifications</p>
      </div>
      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 rounded-lg border border-border bg-card hover:bg-accent/50 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <Badge className={`${getVariant(alert.type)} mt-0.5`}>
                  {getIcon(alert.type)}
                </Badge>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-foreground">{alert.title}</h4>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {alert.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{alert.message}</p>
                  {alert.location && (
                    <p className="text-xs text-muted-foreground">{alert.location}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};
