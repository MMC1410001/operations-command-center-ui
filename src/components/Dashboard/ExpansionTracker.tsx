import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Globe, Handshake, DollarSign } from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { Progress } from "@/components/ui/progress";

export const ExpansionTracker = () => {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricsCard
          title="New Sites"
          value="2"
          subtitle="Under evaluation"
          icon={MapPin}
          variant="success"
        />
        <MetricsCard
          title="Export Markets"
          value="3"
          subtitle="In pipeline"
          icon={Globe}
          variant="blueberry"
        />
        <MetricsCard
          title="Partnerships"
          value="5"
          subtitle="Active discussions"
          icon={Handshake}
          variant="raspberry"
        />
        <MetricsCard
          title="CAPEX Budget"
          value="₹2.8Cr"
          subtitle="FY 2025-26"
          icon={DollarSign}
          variant="warning"
        />
      </div>

      {/* New Site Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            New Farm Sites
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { 
                location: "Wai, Maharashtra", 
                area: "5 hectares", 
                status: "Soil testing", 
                crops: "Blueberry + Raspberry",
                progress: 45,
                timeline: "Q2 2025"
              },
              { 
                location: "Panchgani, Maharashtra", 
                area: "3 hectares", 
                status: "Land negotiation", 
                crops: "Blueberry",
                progress: 25,
                timeline: "Q3 2025"
              },
              { 
                location: "Ooty, Tamil Nadu", 
                area: "8 hectares", 
                status: "Feasibility study", 
                crops: "Blueberry + Strawberry",
                progress: 15,
                timeline: "Q4 2025"
              },
            ].map((site, idx) => (
              <div key={idx} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-sm">{site.location}</h4>
                    <p className="text-xs text-muted-foreground">{site.area} • {site.crops}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium">{site.timeline}</p>
                    <p className="text-xs text-muted-foreground">{site.status}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{site.progress}%</span>
                  </div>
                  <Progress value={site.progress} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Market Development */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Export Market Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { market: "UAE", status: "Trial shipment", volume: "500 kg/month", partner: "Dubai Fresh Foods", stage: "Active" },
              { market: "Singapore", status: "Certification pending", volume: "800 kg/month", partner: "Asia Premium Fruits", stage: "Documentation" },
              { market: "UK", status: "Negotiations", volume: "1,200 kg/month", partner: "British Berries Ltd", stage: "Initial" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-sm">{item.market}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.stage === "Active" ? "bg-success/10 text-success" :
                      item.stage === "Documentation" ? "bg-warning/10 text-warning" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {item.stage}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.partner}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium">{item.volume}</p>
                  <p className="text-xs text-muted-foreground">{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strategic Partnerships */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Handshake className="h-5 w-5 text-primary" />
            Strategic Partnerships
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { partner: "Premium Retail Chain", type: "Distribution", status: "Contract signed", value: "₹45L annual" },
              { partner: "Agri-Tech Company", type: "Technology", status: "Pilot phase", value: "IoT sensors" },
              { partner: "Export House", type: "Export logistics", status: "MoU signed", value: "3 markets" },
              { partner: "Research Institute", type: "R&D collaboration", status: "Discussions", value: "Variety trials" },
              { partner: "Financial Institution", type: "Funding", status: "Term sheet", value: "₹5Cr credit" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.partner}</p>
                  <p className="text-xs text-muted-foreground">{item.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs font-medium">{item.value}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === "Contract signed" || item.status === "MoU signed" ? "bg-success/10 text-success" :
                    item.status === "Pilot phase" || item.status === "Term sheet" ? "bg-blueberry/10 text-blueberry" :
                    "bg-warning/10 text-warning"
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CAPEX Allocation */}
      <Card>
        <CardHeader>
          <CardTitle>CAPEX Allocation FY 2025-26</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { category: "New land & development", allocated: "₹1.2Cr", spent: "₹0.3Cr", percentage: 25 },
              { category: "Infrastructure (shade nets, irrigation)", allocated: "₹0.8Cr", spent: "₹0.2Cr", percentage: 25 },
              { category: "Plant imports", allocated: "₹0.5Cr", spent: "₹0.1Cr", percentage: 20 },
              { category: "Technology & IoT", allocated: "₹0.2Cr", spent: "₹0.05Cr", percentage: 25 },
              { category: "Packhouse expansion", allocated: "₹0.1Cr", spent: "₹0Cr", percentage: 0 },
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.category}</p>
                    <p className="text-xs text-muted-foreground">Allocated: {item.allocated}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{item.spent}</p>
                    <p className="text-xs text-muted-foreground">{item.percentage}% utilized</p>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};