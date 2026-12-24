import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Shield, FileCheck, Bug } from "lucide-react";
import { MetricsCard } from "./MetricsCard";

export const RiskCompliance = () => {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricsCard
          title="Weather Alerts"
          value="1"
          subtitle="Active warnings"
          icon={AlertTriangle}
          variant="warning"
        />
        <MetricsCard
          title="Pest Pressure"
          value="Low"
          subtitle="All farms"
          icon={Bug}
          variant="success"
        />
        <MetricsCard
          title="Certifications"
          value="4/5"
          subtitle="Current & valid"
          icon={Shield}
          variant="blueberry"
        />
        <MetricsCard
          title="Incidents"
          value="0"
          subtitle="Last 30 days"
          icon={FileCheck}
          variant="success"
        />
      </div>

      {/* Weather & Pest Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: "Weather", alert: "Heavy rain expected tomorrow", severity: "Medium", action: "Cover flowering blocks", site: "Shivne" },
              { type: "Pest", alert: "Aphid population increasing", severity: "Low", action: "Monitor & spray if threshold", site: "Mulshi" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === "Weather" ? "bg-blueberry/10 text-blueberry" : "bg-raspberry/10 text-raspberry"
                    }`}>
                      {item.type}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.site}</span>
                  </div>
                  <p className="font-medium text-sm">{item.alert}</p>
                  <p className="text-xs text-muted-foreground mt-1">Action: {item.action}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.severity === "Medium" ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
                }`}>
                  {item.severity}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Certifications & Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { cert: "GlobalG.A.P", status: "Valid", expiry: "Dec 2025", coverage: "Both farms" },
              { cert: "APEDA Registration", status: "Valid", expiry: "Mar 2026", coverage: "Export authorization" },
              { cert: "FSSAI License", status: "Valid", expiry: "Aug 2025", coverage: "Food safety" },
              { cert: "Organic Certification", status: "In Progress", expiry: "—", coverage: "Shivne farm only" },
              { cert: "Labour Welfare", status: "Valid", expiry: "Jun 2025", coverage: "All operations" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{item.cert}</p>
                  <p className="text-xs text-muted-foreground">{item.coverage}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Expires</p>
                    <p className="text-xs font-medium">{item.expiry}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.status === "Valid" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Incident Log */}
      <Card>
        <CardHeader>
          <CardTitle>Incident Log (Last 90 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: "15 Mar 2025", incident: "Minor worker injury - first aid given", severity: "Low", resolved: "Yes" },
              { date: "08 Mar 2025", incident: "Irrigation pump failure", severity: "Medium", resolved: "Yes" },
              { date: "22 Feb 2025", incident: "Quality complaint - undersized berries", severity: "Medium", resolved: "Yes" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.incident}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.severity === "Low" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {item.severity}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.resolved === "Yes" ? "bg-success/10 text-success" : "bg-critical/10 text-critical"
                  }`}>
                    {item.resolved === "Yes" ? "Resolved" : "Open"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insurance Coverage */}
      <Card>
        <CardHeader>
          <CardTitle>Insurance Coverage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { type: "Crop Insurance", coverage: "₹85L", status: "Active", provider: "AIC" },
              { type: "Weather Index", coverage: "₹40L", status: "Active", provider: "HDFC Ergo" },
              { type: "Asset Insurance", coverage: "₹1.2Cr", status: "Active", provider: "ACMEBANK Lombard" },
              { type: "Labour Welfare", coverage: "₹15L", status: "Active", provider: "Oriental" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 border-l-4 border-l-success bg-success/5 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm">{item.type}</h4>
                  <span className="px-2 py-1 bg-success/10 text-success rounded-full text-xs font-medium">
                    {item.status}
                  </span>
                </div>
                <p className="text-xl font-bold">{item.coverage}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.provider}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};