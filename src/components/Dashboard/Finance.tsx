import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, Package, Truck, Megaphone, Building2, FileText, PieChart as PieChartIcon, TrendingDown } from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useState } from "react";

// Comprehensive cost transaction data
const costTransactions = [
  { date: "2025-10-25", costHead: "Production", subCategory: "Labour - Harvesting", invoiceRef: "INV-2025-1043", qty: 1200, unit: "hrs", rate: 200, total: 240000, batchId: "BLU-OCT-25-A", saleVolume: 8870, costPerKg: 27.1, margin: 42.3 },
  { date: "2025-10-24", costHead: "Production", subCategory: "Fertiliser - NPK", invoiceRef: "INV-2025-1041", qty: 500, unit: "kg", rate: 85, total: 42500, batchId: "BLU-OCT-24-B", saleVolume: 8200, costPerKg: 5.2, margin: 48.5 },
  { date: "2025-10-23", costHead: "Post-Harvest", subCategory: "Sorting Labour", invoiceRef: "INV-2025-1038", qty: 8870, unit: "kg", rate: 8, total: 70960, batchId: "BLU-OCT-23-A", saleVolume: 8870, costPerKg: 8.0, margin: 45.2 },
  { date: "2025-10-22", costHead: "Packaging", subCategory: "Clamshells 125g", invoiceRef: "INV-2025-1035", qty: 35480, unit: "units", rate: 6.5, total: 230620, batchId: "BLU-OCT-22-C", saleVolume: 8870, costPerKg: 26.0, margin: 38.8 },
  { date: "2025-10-21", costHead: "Storage", subCategory: "Cold Storage", invoiceRef: "INV-2025-1032", qty: 8870, unit: "kg", rate: 4.7, total: 41689, batchId: "BLU-OCT-21-A", saleVolume: 8870, costPerKg: 4.7, margin: 46.1 },
  { date: "2025-10-20", costHead: "Logistics", subCategory: "Transport - Mumbai", invoiceRef: "INV-2025-1029", qty: 165, unit: "km", rate: 1121, total: 185000, batchId: "BLU-OCT-20-B", saleVolume: 8870, costPerKg: 20.9, margin: 35.4 },
  { date: "2025-10-19", costHead: "Distribution", subCategory: "Last Mile Delivery", invoiceRef: "INV-2025-1026", qty: 50, unit: "km", rate: 1300, total: 65000, batchId: "BLU-OCT-19-A", saleVolume: 8870, costPerKg: 7.3, margin: 44.8 },
  { date: "2025-10-18", costHead: "Marketing", subCategory: "Retail Activation", invoiceRef: "INV-2025-1023", qty: 1, unit: "campaign", rate: 175000, total: 175000, batchId: "BLU-OCT-18-C", saleVolume: 8870, costPerKg: 19.7, margin: 36.2 },
  { date: "2025-10-17", costHead: "Sales Commissions", subCategory: "Distributor Margin", invoiceRef: "INV-2025-1020", qty: 8870, unit: "kg", rate: 18, total: 159660, batchId: "BLU-OCT-17-B", saleVolume: 8870, costPerKg: 18.0, margin: 37.5 },
  { date: "2025-10-16", costHead: "Quality", subCategory: "Testing & Certification", invoiceRef: "INV-2025-1017", qty: 1, unit: "batch", rate: 12000, total: 12000, batchId: "BLU-OCT-16-A", saleVolume: 8870, costPerKg: 1.4, margin: 49.1 },
  { date: "2025-10-15", costHead: "Admin", subCategory: "Management Salaries", invoiceRef: "INV-2025-1014", qty: 1, unit: "month", rate: 285000, total: 285000, batchId: "ALL-OCT", saleVolume: 88700, costPerKg: 3.2, margin: 47.3 },
  { date: "2025-10-14", costHead: "Taxes", subCategory: "GST Output", invoiceRef: "TAX-2025-104", qty: 1, unit: "batch", rate: 45000, total: 45000, batchId: "BLU-OCT-14-B", saleVolume: 8870, costPerKg: 5.1, margin: 45.4 },
  { date: "2025-10-13", costHead: "Finance", subCategory: "Working Capital Interest", invoiceRef: "FIN-2025-104", qty: 1, unit: "month", rate: 65000, total: 65000, batchId: "ALL-OCT", saleVolume: 88700, costPerKg: 0.7, margin: 49.8 },
];

// Cost breakdown by head
const costBreakdownData = [
  { name: "Production", value: 6649500, color: "hsl(var(--chart-1))" },
  { name: "Post-Harvest", value: 3511895, color: "hsl(var(--chart-2))" },
  { name: "Packaging", value: 2306200, color: "hsl(var(--chart-3))" },
  { name: "Storage", value: 418500, color: "hsl(var(--chart-4))" },
  { name: "Logistics", value: 904000, color: "hsl(var(--chart-5))" },
  { name: "Distribution", value: 650000, color: "hsl(var(--chart-1))" },
  { name: "Marketing", value: 875000, color: "hsl(var(--chart-2))" },
  { name: "Sales Commissions", value: 1596600, color: "hsl(var(--chart-3))" },
  { name: "Quality", value: 120000, color: "hsl(var(--chart-4))" },
  { name: "Admin", value: 3420000, color: "hsl(var(--chart-5))" },
  { name: "Taxes", value: 450000, color: "hsl(var(--chart-1))" },
  { name: "Finance", value: 780000, color: "hsl(var(--chart-2))" },
];

// Cost vs Revenue trend
const costRevenueTrend = [
  { month: "Jan", cost: 210, revenue: 342, margin: 38.6 },
  { month: "Feb", cost: 218, revenue: 355, margin: 38.6 },
  { month: "Mar", cost: 223, revenue: 365, margin: 38.9 },
  { month: "Apr", cost: 215, revenue: 350, margin: 38.6 },
  { month: "May", cost: 228, revenue: 371, margin: 38.5 },
];

// Margin by Channel
const marginByChannel = [
  { channel: "Export", margin: 45.2, revenue: 12500000 },
  { channel: "Retail", margin: 38.5, revenue: 6800000 },
  { channel: "B2B", margin: 32.8, revenue: 5800000 },
  { channel: "Online", margin: 41.5, revenue: 2450000 },
];

export const Finance = () => {
  const [selectedCrop, setSelectedCrop] = useState("all");
  const [selectedSite, setSelectedSite] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedCostHead, setSelectedCostHead] = useState("all");
  const [selectedChannel, setSelectedChannel] = useState("all");

  // Calculate KPIs
  const totalCost = costBreakdownData.reduce((sum, item) => sum + item.value, 0);
  const totalYieldKg = 88700;
  const totalRevenue = totalYieldKg * 342; // ₹342/kg avg
  const costPerKg = totalCost / totalYieldKg;
  const revenuePerKg = 342;
  const grossMargin = ((revenuePerKg - costPerKg) / revenuePerKg) * 100;
  
  const postHarvestCost = costBreakdownData.find(c => c.name === "Post-Harvest")?.value || 0;
  const logisticsCost = costBreakdownData.find(c => c.name === "Logistics")?.value || 0;
  const marketingSpend = costBreakdownData.find(c => c.name === "Marketing")?.value || 0;
  
  const postHarvestPercent = (postHarvestCost / totalCost) * 100;
  const logisticsPercent = (logisticsCost / totalCost) * 100;
  const marketingROI = (totalRevenue / marketingSpend) - 1; // ROI = (Revenue - Cost) / Cost

  // Filter cost transactions based on selected filters
  const filteredTransactions = costTransactions.filter(t => {
    if (selectedCostHead !== "all" && t.costHead !== selectedCostHead) return false;
    return true;
  });

  // Group transactions by cost head for tabs
  const productionHarvestData = costTransactions.filter(t => t.costHead === "Production");
  const postHarvestPackagingData = costTransactions.filter(t => ["Post-Harvest", "Packaging"].includes(t.costHead));
  const storageLogisticsData = costTransactions.filter(t => ["Storage", "Logistics", "Distribution"].includes(t.costHead));
  const marketingSalesData = costTransactions.filter(t => ["Marketing", "Sales Commissions"].includes(t.costHead));
  const adminFinanceData = costTransactions.filter(t => ["Admin", "Taxes", "Finance", "Quality"].includes(t.costHead));

  return (
    <div className="space-y-6">
      {/* TOP LAYOUT: KPI Cards + Cost Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricsCard
          title="Total Cost/Kg"
          value={`₹${costPerKg.toFixed(0)}`}
          subtitle={`Total: ₹${(totalCost / 100000).toFixed(1)}L`}
          icon={DollarSign}
          variant={costPerKg > 250 ? "warning" : "success"}
        />
        <MetricsCard
          title="Revenue/Kg"
          value={`₹${revenuePerKg}`}
          subtitle={`Total: ₹${(totalRevenue / 100000).toFixed(1)}L`}
          icon={TrendingUp}
          variant="success"
        />
        <MetricsCard
          title="Gross Margin"
          value={`${grossMargin.toFixed(1)}%`}
          subtitle="After all costs"
          icon={TrendingUp}
          variant="success"
          trend={{ value: 3.2, label: "vs target" }}
        />
        <MetricsCard
          title="Post-Harvest % of Cost"
          value={`${postHarvestPercent.toFixed(1)}%`}
          subtitle={`₹${(postHarvestCost / 100000).toFixed(1)}L total`}
          icon={Package}
          variant="blueberry"
        />
        <MetricsCard
          title="Logistics % of Cost"
          value={`${logisticsPercent.toFixed(1)}%`}
          subtitle={`₹${(logisticsCost / 100000).toFixed(1)}L total`}
          icon={Truck}
          variant="raspberry"
        />
        <MetricsCard
          title="Marketing ROI"
          value={`${marketingROI.toFixed(1)}x`}
          subtitle={`₹${(marketingSpend / 100000).toFixed(1)}L spend`}
          icon={Megaphone}
          variant={marketingROI >= 3 ? "success" : "warning"}
        />
      </div>

      {/* Cost Breakdown Pie Chart */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <PieChartIcon className="h-5 w-5" />
            Cost Breakdown by Head
          </CardTitle>
          <Badge variant="outline">Click slices to drill-down</Badge>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={costBreakdownData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {costBreakdownData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => `₹${(value / 100000).toFixed(2)}L`}
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)"
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* MIDDLE LAYOUT: Tabbed Cost Sections */}
      <Tabs defaultValue="production" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="production">Production & Harvest</TabsTrigger>
          <TabsTrigger value="postharvest">Post-Harvest & Packaging</TabsTrigger>
          <TabsTrigger value="logistics">Storage & Logistics</TabsTrigger>
          <TabsTrigger value="marketing">Marketing & Sales</TabsTrigger>
          <TabsTrigger value="admin">Admin & Finance</TabsTrigger>
        </TabsList>

        {/* Production & Harvest Tab */}
        <TabsContent value="production" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Production Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(productionHarvestData.reduce((s, t) => s + t.total, 0) / 100000).toFixed(1)}L
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {productionHarvestData.length} transactions
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Cost/Kg</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(productionHarvestData.reduce((s, t) => s + t.total, 0) / totalYieldKg).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Production only</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Avg Margin Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(productionHarvestData.reduce((s, t) => s + t.margin, 0) / productionHarvestData.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across batches</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Package className="h-4 w-4" />
                Production & Harvest Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Sub-Category</TableHead>
                    <TableHead>Invoice Ref</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate (₹)</TableHead>
                    <TableHead className="text-right">Total (₹)</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead className="text-right">Sale Vol (kg)</TableHead>
                    <TableHead className="text-right">₹/Kg</TableHead>
                    <TableHead className="text-right">Margin %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productionHarvestData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-xs">{row.date}</TableCell>
                      <TableCell className="font-medium text-xs">{row.subCategory}</TableCell>
                      <TableCell className="text-xs">{row.invoiceRef}</TableCell>
                      <TableCell className="text-right text-xs">{row.qty} {row.unit}</TableCell>
                      <TableCell className="text-right text-xs">{row.rate.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.total.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="outline" className="text-xs">{row.batchId}</Badge>
                      </TableCell>
                      <TableCell className="text-right text-xs">{row.saleVolume.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.costPerKg.toFixed(1)}</TableCell>
                      <TableCell className="text-right text-xs">
                        <span className={row.margin >= 45 ? "text-success font-bold" : row.margin >= 40 ? "text-foreground" : "text-warning"}>
                          {row.margin.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Post-Harvest & Packaging Tab */}
        <TabsContent value="postharvest" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Post-Harvest Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(postHarvestPackagingData.reduce((s, t) => s + t.total, 0) / 100000).toFixed(1)}L
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {postHarvestPackagingData.length} transactions
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Cost/Kg</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(postHarvestPackagingData.reduce((s, t) => s + t.total, 0) / totalYieldKg).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Post-harvest only</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Avg Margin Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(postHarvestPackagingData.reduce((s, t) => s + t.margin, 0) / postHarvestPackagingData.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across batches</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4" />
                Post-Harvest & Packaging Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Cost Head</TableHead>
                    <TableHead>Sub-Category</TableHead>
                    <TableHead>Invoice Ref</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate (₹)</TableHead>
                    <TableHead className="text-right">Total (₹)</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead className="text-right">₹/Kg</TableHead>
                    <TableHead className="text-right">Margin %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {postHarvestPackagingData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-xs">{row.date}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant={row.costHead === "Packaging" ? "default" : "secondary"} className="text-xs">
                          {row.costHead}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-xs">{row.subCategory}</TableCell>
                      <TableCell className="text-xs">{row.invoiceRef}</TableCell>
                      <TableCell className="text-right text-xs">{row.qty.toLocaleString()} {row.unit}</TableCell>
                      <TableCell className="text-right text-xs">{row.rate.toFixed(1)}</TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.total.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="outline" className="text-xs">{row.batchId}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.costPerKg.toFixed(1)}</TableCell>
                      <TableCell className="text-right text-xs">
                        <span className={row.margin >= 45 ? "text-success font-bold" : row.margin >= 40 ? "text-foreground" : "text-warning"}>
                          {row.margin.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Storage & Logistics Tab */}
        <TabsContent value="logistics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Logistics Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(storageLogisticsData.reduce((s, t) => s + t.total, 0) / 100000).toFixed(1)}L
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {storageLogisticsData.length} transactions
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Cost/Kg</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(storageLogisticsData.reduce((s, t) => s + t.total, 0) / totalYieldKg).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Logistics only</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Avg Margin Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(storageLogisticsData.reduce((s, t) => s + t.margin, 0) / storageLogisticsData.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across batches</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Truck className="h-4 w-4" />
                Storage & Logistics Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Cost Head</TableHead>
                    <TableHead>Sub-Category</TableHead>
                    <TableHead>Invoice Ref</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate (₹)</TableHead>
                    <TableHead className="text-right">Total (₹)</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead className="text-right">₹/Kg</TableHead>
                    <TableHead className="text-right">Margin %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {storageLogisticsData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-xs">{row.date}</TableCell>
                      <TableCell className="text-xs">
                        <Badge 
                          variant={
                            row.costHead === "Storage" ? "default" : 
                            row.costHead === "Logistics" ? "secondary" : "outline"
                          } 
                          className="text-xs"
                        >
                          {row.costHead}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-xs">{row.subCategory}</TableCell>
                      <TableCell className="text-xs">{row.invoiceRef}</TableCell>
                      <TableCell className="text-right text-xs">{row.qty} {row.unit}</TableCell>
                      <TableCell className="text-right text-xs">{row.rate.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.total.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="outline" className="text-xs">{row.batchId}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.costPerKg.toFixed(1)}</TableCell>
                      <TableCell className="text-right text-xs">
                        <span className={row.margin >= 45 ? "text-success font-bold" : row.margin >= 40 ? "text-foreground" : "text-warning"}>
                          {row.margin.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Marketing & Sales Tab */}
        <TabsContent value="marketing" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Marketing & Sales Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(marketingSalesData.reduce((s, t) => s + t.total, 0) / 100000).toFixed(1)}L
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {marketingSalesData.length} transactions
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Cost/Kg</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(marketingSalesData.reduce((s, t) => s + t.total, 0) / totalYieldKg).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Marketing & sales only</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Avg Margin Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(marketingSalesData.reduce((s, t) => s + t.margin, 0) / marketingSalesData.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across batches</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Megaphone className="h-4 w-4" />
                Marketing & Sales Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Cost Head</TableHead>
                    <TableHead>Sub-Category</TableHead>
                    <TableHead>Invoice Ref</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate (₹)</TableHead>
                    <TableHead className="text-right">Total (₹)</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead className="text-right">₹/Kg</TableHead>
                    <TableHead className="text-right">Margin %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marketingSalesData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-xs">{row.date}</TableCell>
                      <TableCell className="text-xs">
                        <Badge 
                          variant={row.costHead === "Marketing" ? "default" : "secondary"} 
                          className="text-xs"
                        >
                          {row.costHead}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-xs">{row.subCategory}</TableCell>
                      <TableCell className="text-xs">{row.invoiceRef}</TableCell>
                      <TableCell className="text-right text-xs">{row.qty} {row.unit}</TableCell>
                      <TableCell className="text-right text-xs">{row.rate.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.total.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="outline" className="text-xs">{row.batchId}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.costPerKg.toFixed(1)}</TableCell>
                      <TableCell className="text-right text-xs">
                        <span className={row.margin >= 45 ? "text-success font-bold" : row.margin >= 40 ? "text-foreground" : "text-warning"}>
                          {row.margin.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Admin & Finance Tab */}
        <TabsContent value="admin" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Admin & Finance Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(adminFinanceData.reduce((s, t) => s + t.total, 0) / 100000).toFixed(1)}L
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {adminFinanceData.length} transactions
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Cost/Kg</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₹{(adminFinanceData.reduce((s, t) => s + t.total, 0) / totalYieldKg).toFixed(1)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Admin & finance only</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Avg Margin Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(adminFinanceData.reduce((s, t) => s + t.margin, 0) / adminFinanceData.length).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Across batches</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4" />
                Admin & Finance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Cost Head</TableHead>
                    <TableHead>Sub-Category</TableHead>
                    <TableHead>Invoice Ref</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate (₹)</TableHead>
                    <TableHead className="text-right">Total (₹)</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead className="text-right">₹/Kg</TableHead>
                    <TableHead className="text-right">Margin %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adminFinanceData.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-xs">{row.date}</TableCell>
                      <TableCell className="text-xs">
                        <Badge 
                          variant={
                            row.costHead === "Admin" ? "default" : 
                            row.costHead === "Taxes" ? "destructive" :
                            row.costHead === "Finance" ? "secondary" : "outline"
                          } 
                          className="text-xs"
                        >
                          {row.costHead}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-xs">{row.subCategory}</TableCell>
                      <TableCell className="text-xs">{row.invoiceRef}</TableCell>
                      <TableCell className="text-right text-xs">{row.qty} {row.unit}</TableCell>
                      <TableCell className="text-right text-xs">{row.rate.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.total.toLocaleString()}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="outline" className="text-xs">{row.batchId}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-xs">{row.costPerKg.toFixed(1)}</TableCell>
                      <TableCell className="text-right text-xs">
                        <span className={row.margin >= 45 ? "text-success font-bold" : row.margin >= 40 ? "text-foreground" : "text-warning"}>
                          {row.margin.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* BOTTOM LAYOUT: Charts & Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost vs Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Cost vs Revenue Trend (₹/Kg)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={costRevenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="cost" stroke="hsl(var(--destructive))" strokeWidth={2} name="Cost/Kg" />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Revenue/Kg" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Margin by Channel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Margin by Channel (%)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marginByChannel}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="channel" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }}
                  formatter={(value: number) => `${value.toFixed(1)}%`}
                />
                <Bar dataKey="margin" fill="hsl(var(--chart-2))" name="Margin %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Filters Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Filters & Export</span>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Export to CSV
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Crop</label>
              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Crops</SelectItem>
                  <SelectItem value="blueberry">Blueberry</SelectItem>
                  <SelectItem value="raspberry">Raspberry</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Site</label>
              <Select value={selectedSite} onValueChange={setSelectedSite}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sites</SelectItem>
                  <SelectItem value="shivne">Shivne (7 ha)</SelectItem>
                  <SelectItem value="mulshi">Mulshi (2.3 ha)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Cost Head</label>
              <Select value={selectedCostHead} onValueChange={setSelectedCostHead}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Heads</SelectItem>
                  <SelectItem value="Production">Production</SelectItem>
                  <SelectItem value="Post-Harvest">Post-Harvest</SelectItem>
                  <SelectItem value="Packaging">Packaging</SelectItem>
                  <SelectItem value="Storage">Storage</SelectItem>
                  <SelectItem value="Logistics">Logistics</SelectItem>
                  <SelectItem value="Distribution">Distribution</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Sales Commissions">Sales Commissions</SelectItem>
                  <SelectItem value="Quality">Quality</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Taxes">Taxes</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Channel</label>
              <Select value={selectedChannel} onValueChange={setSelectedChannel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Channels</SelectItem>
                  <SelectItem value="export">Export</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="b2b">B2B</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
