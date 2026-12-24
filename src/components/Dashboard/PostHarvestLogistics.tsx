import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Thermometer, Truck, AlertCircle } from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { Progress } from "@/components/ui/progress";

export const PostHarvestLogistics = () => {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricsCard
          title="Packhouse Output"
          value="2,450 kg"
          subtitle="Today"
          icon={Package}
          variant="success"
        />
        <MetricsCard
          title="Cold Chain %"
          value="98.5%"
          subtitle="Compliance this week"
          icon={Thermometer}
          variant="blueberry"
          trend={{ value: 2, label: "vs last week" }}
        />
        <MetricsCard
          title="In Transit"
          value="12"
          subtitle="Active shipments"
          icon={Truck}
          variant="default"
        />
        <MetricsCard
          title="Temp Alerts"
          value="2"
          subtitle="Last 24 hours"
          icon={AlertCircle}
          variant="warning"
        />
      </div>

      {/* Grade Mix */}
      <Card>
        <CardHeader>
          <CardTitle>Grade Mix & Packout</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { grade: "Premium (A+)", percentage: 65, color: "bg-success" },
              { grade: "Grade A", percentage: 25, color: "bg-blueberry" },
              { grade: "Grade B", percentage: 8, color: "bg-warning" },
              { grade: "Reject", percentage: 2, color: "bg-critical" },
            ].map((item) => (
              <div key={item.grade} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.grade}</span>
                  <span className="text-muted-foreground">{item.percentage}%</span>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Inventory Status */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-success/5 border-l-4 border-l-success rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Fresh Stock</p>
              <p className="text-2xl font-bold text-foreground mt-1">3,850 kg</p>
              <p className="text-xs text-muted-foreground mt-1">Avg age: 1.2 days</p>
            </div>
            <div className="p-4 bg-blueberry/5 border-l-4 border-l-blueberry rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Frozen Stock</p>
              <p className="text-2xl font-bold text-foreground mt-1">18,200 kg</p>
              <p className="text-xs text-muted-foreground mt-1">IQF storage</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipment Tracker */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-primary" />
            Active Shipments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: "SHP-001", destination: "Mumbai", quantity: "850 kg", temp: "2.5°C", status: "In Transit", eta: "4 hrs" },
              { id: "SHP-002", destination: "Bangalore", quantity: "620 kg", temp: "3.1°C", status: "In Transit", eta: "8 hrs" },
              { id: "SHP-003", destination: "Delhi", quantity: "1,200 kg", temp: "2.8°C", status: "Loading", eta: "—" },
            ].map((shipment) => (
              <div key={shipment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{shipment.id}</p>
                  <p className="text-xs text-muted-foreground">{shipment.destination} • {shipment.quantity}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    parseFloat(shipment.temp) < 4 ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {shipment.temp}
                  </span>
                  <span className="text-xs text-muted-foreground">{shipment.status}</span>
                  <span className="text-xs font-medium">{shipment.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};