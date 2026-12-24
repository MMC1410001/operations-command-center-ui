import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Droplet, Leaf, TrendingDown } from "lucide-react";
import { MetricsCard } from "./MetricsCard";

export const RnDInnovation = () => {
  return (
    <div className="space-y-6">
      {/* Sustainability Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricsCard
          title="Water Use"
          value="450 L/kg"
          subtitle="Production"
          icon={Droplet}
          variant="blueberry"
          trend={{ value: -12, label: "vs last year" }}
        />
        <MetricsCard
          title="Fertiliser Efficiency"
          value="92%"
          subtitle="Nutrient uptake"
          icon={Leaf}
          variant="success"
          trend={{ value: 5, label: "improvement" }}
        />
        <MetricsCard
          title="Carbon Footprint"
          value="1.2 kg CO₂"
          subtitle="Per kg fruit"
          icon={TrendingDown}
          variant="raspberry"
          trend={{ value: -8, label: "reduction" }}
        />
        <MetricsCard
          title="Active Trials"
          value="4"
          subtitle="New varieties"
          icon={Lightbulb}
          variant="warning"
        />
      </div>

      {/* Variety Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Variety Trial Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { variety: "Sekoya Mega (Blueberry)", stage: "Field Trial", plants: "500", performance: "Yield 15% above Beauty", status: "Promising" },
              { variety: "Imara (Raspberry)", stage: "Observation", plants: "200", performance: "Extended shelf life", status: "Monitoring" },
              { variety: "Ventura (Blueberry)", stage: "Commercial Eval", plants: "1,000", performance: "Good Brix, firm", status: "Scale-up planned" },
              { variety: "Nova (Raspberry)", stage: "Initial Trial", plants: "100", performance: "High chill adaptation", status: "Early stage" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.variety}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.performance}</p>
                  <p className="text-xs text-muted-foreground">{item.plants} plants</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === "Promising" ? "bg-success/10 text-success" :
                    item.status === "Scale-up planned" ? "bg-blueberry/10 text-blueberry" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.stage}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Technology Adoption */}
      <Card>
        <CardHeader>
          <CardTitle>Technology & Innovation Initiatives</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { tech: "Drip Fertigation System", status: "Implemented", impact: "30% water saving", adoption: "100%" },
              { tech: "IoT Soil Sensors", status: "Pilot Phase", impact: "Real-time monitoring", adoption: "40%" },
              { tech: "Precision Pest Management", status: "Planning", impact: "Reduce chemicals 25%", adoption: "0%" },
              { tech: "Automated Climate Control", status: "Implemented", impact: "Better flowering", adoption: "60%" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 border-l-4 border-l-primary bg-muted/30 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm">{item.tech}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === "Implemented" ? "bg-success/10 text-success" :
                    item.status === "Pilot Phase" ? "bg-warning/10 text-warning" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{item.impact}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary"
                      style={{ width: item.adoption }}
                    />
                  </div>
                  <span className="text-xs font-medium">{item.adoption}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sustainability Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle>Sustainability Scorecard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { metric: "Organic Certification Progress", score: 75, target: "100% by 2025" },
              { metric: "Renewable Energy Usage", score: 45, target: "Solar panels installed" },
              { metric: "Waste Reduction", score: 82, target: "Composting all organic waste" },
              { metric: "Biodiversity Index", score: 68, target: "Native pollinator zones" },
            ].map((item) => (
              <div key={item.metric} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.metric}</span>
                  <span className="text-muted-foreground">{item.score}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success transition-all"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">{item.target}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};