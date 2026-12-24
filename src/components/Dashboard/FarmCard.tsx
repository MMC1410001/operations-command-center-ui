import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Sprout } from "lucide-react";

interface FarmCardProps {
  name: string;
  location: string;
  area: string;
  crops: {
    type: "blueberry" | "raspberry";
    variety: string;
    count: number;
    phase: string;
  }[];
  status: "healthy" | "warning" | "attention";
}

export const FarmCard = ({ name, location, area, crops, status }: FarmCardProps) => {
  const statusConfig = {
    healthy: { color: "bg-success", label: "Optimal" },
    warning: { color: "bg-warning", label: "Monitor" },
    attention: { color: "bg-critical", label: "Attention" },
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
            <span className="mx-2">•</span>
            <span>{area}</span>
          </div>
        </div>
        <Badge className={`${statusConfig[status].color} text-white`}>
          {statusConfig[status].label}
        </Badge>
      </div>

      <div className="space-y-3">
        {crops.map((crop, idx) => (
          <div 
            key={idx} 
            className={`p-3 rounded-lg border-l-4 ${
              crop.type === "blueberry" 
                ? "border-l-blueberry bg-blueberry/5" 
                : "border-l-raspberry bg-raspberry/5"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sprout className={`h-4 w-4 ${
                  crop.type === "blueberry" ? "text-blueberry" : "text-raspberry"
                }`} />
                <span className="font-semibold text-sm">{crop.variety}</span>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {crop.count.toLocaleString()} plants
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full ${
                    crop.type === "blueberry" ? "bg-blueberry" : "bg-raspberry"
                  }`}
                  style={{ width: "65%" }}
                />
              </div>
              <span className="text-xs font-medium">{crop.phase}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
