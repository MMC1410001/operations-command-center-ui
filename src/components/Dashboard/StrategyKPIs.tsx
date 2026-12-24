import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, TrendingUp, AlertTriangle, Award } from "lucide-react";
import { MetricsCard } from "./MetricsCard";

export const StrategyKPIs = () => {
  return (
    <div className="space-y-6">
      {/* Vision & Mission */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Vision & Mission
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">Vision</h4>
              <p className="text-foreground">Leading premium berry producer in India with world-class genetics and sustainable farming practices</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">Mission</h4>
              <p className="text-foreground">Deliver consistent, high-quality berries through advanced agronomy, efficient operations, and strategic market partnerships</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quarterly Scorecard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricsCard
          title="Yield Achievement"
          value="102%"
          subtitle="vs quarterly target"
          icon={TrendingUp}
          variant="success"
          trend={{ value: 2, label: "vs plan" }}
        />
        <MetricsCard
          title="Cost Efficiency"
          value="₹185/kg"
          subtitle="All-in cost"
          icon={Award}
          variant="blueberry"
          trend={{ value: -8, label: "vs budget" }}
        />
        <MetricsCard
          title="Revenue/Ha"
          value="₹28.5L"
          subtitle="This quarter"
          icon={TrendingUp}
          variant="raspberry"
          trend={{ value: 15, label: "vs last Q" }}
        />
        <MetricsCard
          title="Active Risks"
          value="3"
          subtitle="Medium priority"
          icon={AlertTriangle}
          variant="warning"
        />
      </div>

      {/* Risk Register */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Risk Register
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { risk: "Unseasonal rainfall during flowering", severity: "High", mitigation: "Covered structures planned for 30% of area", status: "In Progress" },
              { risk: "Labour shortage during peak harvest", severity: "Medium", mitigation: "Partnership with 2 labour contractors", status: "Mitigated" },
              { risk: "Import delays from Europe", severity: "Medium", mitigation: "Buffer stock + local nursery development", status: "Monitoring" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.risk}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.mitigation}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.severity === "High" ? "bg-critical/10 text-critical" : "bg-warning/10 text-warning"
                  }`}>
                    {item.severity}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};