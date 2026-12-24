import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Users, Droplet, Award } from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { FarmCard } from "./FarmCard";
import { YieldChart } from "./YieldChart";

export const ProductionModule = () => {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricsCard
          title="Total Area"
          value="9.3 ha"
          subtitle="25 acres under cultivation"
          icon={Sprout}
          variant="success"
        />
        <MetricsCard
          title="Labour Productivity"
          value="45 kg/day"
          subtitle="Per picker"
          icon={Users}
          variant="blueberry"
          trend={{ value: 8, label: "vs last month" }}
        />
        <MetricsCard
          title="Water Usage"
          value="450 L/kg"
          subtitle="Production efficiency"
          icon={Droplet}
          variant="raspberry"
          trend={{ value: -12, label: "improvement" }}
        />
        <MetricsCard
          title="Quality Score"
          value="18.2 Brix"
          subtitle="Avg sweetness"
          icon={Award}
          variant="success"
        />
      </div>

      {/* Farm Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FarmCard
          name="Shivne Farm"
          location="Shivne, Maharashtra"
          area="7 hectares (17.3 acres)"
          status="healthy"
          crops={[
            {
              type: "blueberry",
              variety: "Sekoya Pop",
              count: 28000,
              phase: "Flowering",
            },
            {
              type: "blueberry",
              variety: "Sekoya Beauty",
              count: 1000,
              phase: "Vegetative",
            },
          ]}
        />
        <FarmCard
          name="Mulshi Farm"
          location="Mulshi, Maharashtra"
          area="2.3 hectares (5.7 acres)"
          status="warning"
          crops={[
            {
              type: "raspberry",
              variety: "Serafina",
              count: 20000,
              phase: "Fruiting",
            },
            {
              type: "raspberry",
              variety: "Konza",
              count: 4000,
              phase: "Flowering",
            },
          ]}
        />
      </div>

      {/* Yield Chart */}
      <YieldChart />

      {/* Crop Stage Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Crop Stage by Block</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {[
              { block: "S-A1", stage: "Fruiting", color: "bg-success" },
              { block: "S-A2", stage: "Flowering", color: "bg-blueberry" },
              { block: "S-B1", stage: "Vegetative", color: "bg-warning" },
              { block: "S-B2", stage: "Fruiting", color: "bg-success" },
              { block: "M-C1", stage: "Fruiting", color: "bg-success" },
              { block: "M-C2", stage: "Flowering", color: "bg-blueberry" },
            ].map((item) => (
              <div key={item.block} className={`p-3 ${item.color}/10 border-l-4 ${item.color.replace('bg-', 'border-l-')} rounded-lg`}>
                <p className="text-xs font-medium text-muted-foreground">{item.block}</p>
                <p className="text-sm font-semibold text-foreground mt-1">{item.stage}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Fertilisation Tracker */}
      <Card>
        <CardHeader>
          <CardTitle>Fertilisation Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { block: "Shivne A1", lastApplied: "3 days ago", nextDue: "In 4 days", formula: "NPK 19-19-19", status: "On schedule" },
              { block: "Shivne B2", lastApplied: "1 day ago", nextDue: "In 6 days", formula: "Calcium nitrate", status: "On schedule" },
              { block: "Mulshi C1", lastApplied: "5 days ago", nextDue: "Today", formula: "NPK 20-20-20", status: "Due today" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{item.block}</p>
                  <p className="text-xs text-muted-foreground">{item.formula}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Last: {item.lastApplied}</p>
                    <p className="text-xs text-muted-foreground">Next: {item.nextDue}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === "Due today" ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};