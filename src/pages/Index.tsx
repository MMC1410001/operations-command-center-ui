import { MetricsCard } from "@/components/Dashboard/MetricsCard";
import { AlertsPanel } from "@/components/Dashboard/AlertsPanel";
import { ImportPipeline } from "@/components/Dashboard/ImportPipeline";
import { StrategyKPIs } from "@/components/Dashboard/StrategyKPIs";
import { ProductionModule } from "@/components/Dashboard/ProductionModule";
import { PostHarvestLogistics } from "@/components/Dashboard/PostHarvestLogistics";
import { SalesMarketing } from "@/components/Dashboard/SalesMarketing";
import { Finance } from "@/components/Dashboard/Finance";
import { RnDInnovation } from "@/components/Dashboard/RnDInnovation";
import { RiskCompliance } from "@/components/Dashboard/RiskCompliance";
import { MeetingsReporting } from "@/components/Dashboard/MeetingsReporting";
import { ExpansionTracker } from "@/components/Dashboard/ExpansionTracker";
import { ProductionTimeline } from "@/components/Dashboard/ProductionTimeline";
import { EnvironmentMonitoring } from "@/components/Dashboard/EnvironmentMonitoring";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Sprout, TrendingUp, DollarSign, Package, MapPin, Calendar, BarChart3, Target, Truck, ShoppingCart, Lightbulb, Shield, Users, TrendingUp as Growth, Cloud, PackageCheck, UserCog, Cherry } from "lucide-react";
import farmHero from "@/assets/farm-hero.jpg";
import { HarvestInventory } from "@/components/Dashboard/HarvestInventory";
import { HRManagement } from "@/components/Dashboard/HRManagement";
import { FarmMapView } from "@/components/Dashboard/FarmMapView";
import { ProductionSummary } from "@/components/Dashboard/ProductionSummary";
import { RaspberryProductionDB } from "@/components/Dashboard/RaspberryProductionDB";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with Hero Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={farmHero} 
          alt="Farm2Farm Operations" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent">
          <div className="container mx-auto px-6 h-full flex items-center">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Farm2Farm Command Center
              </h1>
              <p className="text-white/90 text-lg">
                Real-time control for berry operations across 25 acres
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="w-full">
          <div className="mb-8 pb-4 border-b">
            <TabsList className="h-auto w-full flex flex-wrap gap-2 bg-transparent p-0 justify-start">
            <TabsTrigger value="overview" className="text-xs lg:text-sm px-4 py-2">
              <BarChart3 className="h-4 w-4 mr-1" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="strategy" className="text-xs lg:text-sm px-4 py-2">
              <Target className="h-4 w-4 mr-1" />
              Strategy
            </TabsTrigger>
            <TabsTrigger value="production" className="text-xs lg:text-sm px-4 py-2">
              <Sprout className="h-4 w-4 mr-1" />
              Production
            </TabsTrigger>
            <TabsTrigger value="timeline" className="text-xs lg:text-sm px-4 py-2">
              <Calendar className="h-4 w-4 mr-1" />
              Timeline
            </TabsTrigger>
            <TabsTrigger value="environment" className="text-xs lg:text-sm px-4 py-2">
              <Cloud className="h-4 w-4 mr-1" />
              Environment
            </TabsTrigger>
            <TabsTrigger value="inventory" className="text-xs lg:text-sm px-4 py-2">
              <PackageCheck className="h-4 w-4 mr-1" />
              Inventory
            </TabsTrigger>
            <TabsTrigger value="logistics" className="text-xs lg:text-sm px-4 py-2">
              <Truck className="h-4 w-4 mr-1" />
              Logistics
            </TabsTrigger>
            <TabsTrigger value="sales" className="text-xs lg:text-sm px-4 py-2">
              <ShoppingCart className="h-4 w-4 mr-1" />
              Sales
            </TabsTrigger>
            <TabsTrigger value="finance" className="text-xs lg:text-sm px-4 py-2">
              <DollarSign className="h-4 w-4 mr-1" />
              Finance
            </TabsTrigger>
            <TabsTrigger value="rnd" className="text-xs lg:text-sm px-4 py-2">
              <Lightbulb className="h-4 w-4 mr-1" />
              R&D
            </TabsTrigger>
            <TabsTrigger value="risk" className="text-xs lg:text-sm px-4 py-2">
              <Shield className="h-4 w-4 mr-1" />
              Risk
            </TabsTrigger>
            <TabsTrigger value="meetings" className="text-xs lg:text-sm px-4 py-2">
              <Users className="h-4 w-4 mr-1" />
              Meetings
            </TabsTrigger>
            <TabsTrigger value="expansion" className="text-xs lg:text-sm px-4 py-2">
              <Growth className="h-4 w-4 mr-1" />
              Expansion
            </TabsTrigger>
            <TabsTrigger value="hr" className="text-xs lg:text-sm px-4 py-2">
              <UserCog className="h-4 w-4 mr-1" />
              HR
            </TabsTrigger>
            <TabsTrigger value="raspberry" className="text-xs lg:text-sm px-4 py-2">
              <Cherry className="h-4 w-4 mr-1" />
              Raspberry
            </TabsTrigger>
            <TabsTrigger value="insights" className="text-xs lg:text-sm px-4 py-2">
              <Package className="h-4 w-4 mr-1" />
              Insights
            </TabsTrigger>
          </TabsList>
          </div>

          {/* Overview Tab - KPI Dashboard */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Total Plants"
                value="53,000"
                subtitle="Across 2 farms"
                icon={Sprout}
                variant="success"
                trend={{ value: 8, label: "vs last quarter" }}
              />
              <MetricsCard
                title="Avg Yield"
                value="3.1 kg"
                subtitle="Per plant this season"
                icon={TrendingUp}
                variant="blueberry"
                trend={{ value: 12, label: "vs target" }}
              />
              <MetricsCard
                title="Revenue/Ha"
                value="₹28.5L"
                subtitle="Current season"
                icon={DollarSign}
                variant="raspberry"
                trend={{ value: 15, label: "vs last year" }}
              />
              <MetricsCard
                title="Active Imports"
                value="2"
                subtitle="8,000 plants in transit"
                icon={Package}
                variant="warning"
              />
            </div>

            <FarmMapView />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AlertsPanel />
              <ImportPipeline />
            </div>
          </TabsContent>

          <TabsContent value="strategy">
            <StrategyKPIs />
          </TabsContent>

          <TabsContent value="production">
            <ProductionModule />
          </TabsContent>

          <TabsContent value="timeline">
            <ProductionTimeline />
          </TabsContent>

          <TabsContent value="environment">
            <EnvironmentMonitoring />
          </TabsContent>

          <TabsContent value="inventory">
            <HarvestInventory />
          </TabsContent>

          <TabsContent value="logistics">
            <PostHarvestLogistics />
          </TabsContent>

          <TabsContent value="sales">
            <SalesMarketing />
          </TabsContent>

          <TabsContent value="finance">
            <Finance />
          </TabsContent>

          <TabsContent value="rnd">
            <RnDInnovation />
          </TabsContent>

          <TabsContent value="risk">
            <RiskCompliance />
          </TabsContent>

          <TabsContent value="meetings">
            <MeetingsReporting />
          </TabsContent>

          <TabsContent value="expansion">
            <ExpansionTracker />
          </TabsContent>

          <TabsContent value="hr">
            <HRManagement />
          </TabsContent>

          <TabsContent value="raspberry">
            <RaspberryProductionDB />
          </TabsContent>

          <TabsContent value="insights">
            <ProductionSummary />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-12 py-6 bg-card">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>2 Active Farms • 25 Acres • 53,000 Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Last updated: {new Date().toLocaleString()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
