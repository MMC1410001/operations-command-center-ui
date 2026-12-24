import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Plane, Home, Sprout } from "lucide-react";

interface ImportStage {
  stage: string;
  status: "completed" | "in-progress" | "pending";
  date?: string;
}

interface ImportBatch {
  id: string;
  variety: string;
  quantity: number;
  origin: string;
  destination: string;
  stages: ImportStage[];
}

const imports: ImportBatch[] = [
  {
    id: "IMP-2024-001",
    variety: "Sekoya Pop",
    quantity: 5000,
    origin: "Spain",
    destination: "Shivne",
    stages: [
      { stage: "Ordered", status: "completed", date: "Jan 15" },
      { stage: "In Transit", status: "in-progress", date: "Feb 2" },
      { stage: "Customs", status: "pending" },
      { stage: "Planted", status: "pending" },
    ],
  },
  {
    id: "IMP-2024-002",
    variety: "Serafina",
    quantity: 3000,
    origin: "Netherlands",
    destination: "Mulshi",
    stages: [
      { stage: "Ordered", status: "completed", date: "Jan 20" },
      { stage: "In Transit", status: "completed", date: "Feb 5" },
      { stage: "Customs", status: "in-progress", date: "Feb 10" },
      { stage: "Planted", status: "pending" },
    ],
  },
];

export const ImportPipeline = () => {
  const getStageIcon = (index: number) => {
    const icons = [Package, Plane, Home, Sprout];
    const Icon = icons[index] || Package;
    return <Icon className="h-4 w-4" />;
  };

  const getStatusColor = (status: ImportStage["status"]) => {
    switch (status) {
      case "completed":
        return "bg-success text-success-foreground";
      case "in-progress":
        return "bg-warning text-warning-foreground";
      case "pending":
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-foreground">Import Pipeline</h3>
        <p className="text-sm text-muted-foreground">Track plant imports from origin to field</p>
      </div>
      <div className="space-y-6">
        {imports.map((batch) => (
          <div key={batch.id} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-semibold text-foreground">{batch.variety}</h4>
                <p className="text-sm text-muted-foreground">
                  {batch.quantity.toLocaleString()} plants • {batch.origin} → {batch.destination}
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                {batch.id}
              </Badge>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
              <div className="space-y-4">
                {batch.stages.map((stage, idx) => (
                  <div key={idx} className="relative flex items-center gap-4">
                    <div
                      className={`relative z-10 p-2 rounded-full ${getStatusColor(stage.status)}`}
                    >
                      {getStageIcon(idx)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm text-foreground">{stage.stage}</span>
                        {stage.date && (
                          <span className="text-xs text-muted-foreground">{stage.date}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
