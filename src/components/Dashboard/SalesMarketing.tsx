import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, TrendingUp, Award, MapPin, Building2, Filter, Package, Factory } from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useState } from "react";

// Comprehensive sales transaction data with Product and Source
const salesTransactions = [
  { date: "2025-10-31", city: "Mumbai", customer: "Nature's Basket", product: "Blueberry", productType: "Fresh 125g", source: "Own Production", grade: "A", qty: 450, unitPrice: 420, total: 189000, channel: "Retail", remarks: "Premium display", margin: 42.5 },
  { date: "2025-10-31", city: "Delhi", customer: "Premium Hotels", product: "Raspberry", productType: "Fresh 100g", source: "Own Production", grade: "A", qty: 320, unitPrice: 480, total: 153600, channel: "B2B", remarks: "Weekly contract", margin: 45.2 },
  { date: "2025-10-31", city: "Bangalore", customer: "Reliance Fresh", product: "Blueberry", productType: "Fresh 125g", source: "Trading", grade: "B", qty: 280, unitPrice: 350, total: 98000, channel: "Retail", remarks: "Sourced from partner", margin: 18.8 },
  { date: "2025-10-30", city: "Mumbai", customer: "Dubai Exports", product: "Blueberry", productType: "Fresh 250g", source: "Own Production", grade: "A", qty: 520, unitPrice: 430, total: 223600, channel: "Export", remarks: "Air freight", margin: 48.5 },
  { date: "2025-10-30", city: "Pune", customer: "D-Mart Premium", product: "Raspberry", productType: "Fresh 100g", source: "Own Production", grade: "A", qty: 180, unitPrice: 470, total: 84600, channel: "Retail", remarks: "New listing", margin: 43.8 },
  { date: "2025-10-30", city: "Hyderabad", customer: "BigBasket", product: "Blueberry", productType: "Fresh 125g", source: "Trading", grade: "B", qty: 220, unitPrice: 340, total: 74800, channel: "Online", remarks: "Flash sale", margin: 15.2 },
  { date: "2025-10-29", city: "Delhi", customer: "Taj Hotels", product: "Blueberry", productType: "Fresh 500g", source: "Own Production", grade: "A", qty: 380, unitPrice: 420, total: 159600, channel: "B2B", remarks: "Bulk order", margin: 44.8 },
  { date: "2025-10-29", city: "Mumbai", customer: "Foodhall", product: "Raspberry", productType: "Fresh 125g", source: "Own Production", grade: "A", qty: 290, unitPrice: 490, total: 142100, channel: "Retail", remarks: "Premium segment", margin: 46.5 },
  { date: "2025-10-29", city: "Bangalore", customer: "Cafe Chains", product: "Blueberry", productType: "Frozen 500g", source: "Trading", grade: "C", qty: 150, unitPrice: 280, total: 42000, channel: "B2B", remarks: "Processing grade", margin: 8.5 },
  { date: "2025-10-28", city: "Chennai", customer: "Spencer's", product: "Blueberry", productType: "Fresh 125g", source: "Own Production", grade: "A", qty: 260, unitPrice: 410, total: 106600, channel: "Retail", remarks: "Regular order", margin: 41.2 },
  { date: "2025-10-28", city: "Pune", customer: "Amazon Fresh", product: "Raspberry", productType: "Fresh 100g", source: "Trading", grade: "B", qty: 140, unitPrice: 380, total: 53200, channel: "Online", remarks: "Marketplace", margin: 16.8 },
  { date: "2025-10-28", city: "Kolkata", customer: "Big Bazaar", product: "Blueberry", productType: "Fresh 125g", source: "Own Production", grade: "A", qty: 190, unitPrice: 400, total: 76000, channel: "Retail", remarks: "Promo period", margin: 40.5 },
  { date: "2025-10-27", city: "Mumbai", customer: "Singapore Exports", product: "Blueberry", productType: "Fresh 250g", source: "Own Production", grade: "A", qty: 480, unitPrice: 425, total: 204000, channel: "Export", remarks: "Premium export", margin: 47.8 },
  { date: "2025-10-27", city: "Delhi", customer: "ITC Hotels", product: "Raspberry", productType: "Fresh 100g", source: "Own Production", grade: "A", qty: 340, unitPrice: 485, total: 164900, channel: "B2B", remarks: "Long-term contract", margin: 45.8 },
  { date: "2025-10-27", city: "Bangalore", customer: "More Supermarket", product: "Blueberry", productType: "Fresh 125g", source: "Trading", grade: "B", qty: 250, unitPrice: 345, total: 86250, channel: "Retail", remarks: "Volume order", margin: 17.5 },
  { date: "2025-10-26", city: "Mumbai", customer: "Le Marche", product: "Raspberry", productType: "Fresh 125g", source: "Own Production", grade: "A", qty: 210, unitPrice: 495, total: 103950, channel: "Retail", remarks: "Gourmet store", margin: 46.2 },
  { date: "2025-10-26", city: "Delhi", customer: "Oberoi Hotels", product: "Blueberry", productType: "Fresh 500g", source: "Own Production", grade: "A", qty: 300, unitPrice: 415, total: 124500, channel: "B2B", remarks: "Catering", margin: 43.5 },
];

// Aggregated data for visualizations
const salesByCity = [
  { city: "Mumbai", salesValue: 1043250, volume: 1950, avgPrice: 535 },
  { city: "Delhi", salesValue: 602600, volume: 1340, avgPrice: 450 },
  { city: "Bangalore", salesValue: 226250, volume: 680, avgPrice: 333 },
  { city: "Pune", salesValue: 137800, volume: 320, avgPrice: 431 },
  { city: "Hyderabad", salesValue: 74800, volume: 220, avgPrice: 340 },
  { city: "Chennai", salesValue: 106600, volume: 260, avgPrice: 410 },
  { city: "Kolkata", salesValue: 76000, volume: 190, avgPrice: 400 },
];

const salesByProduct = [
  { product: "Blueberry", value: 60, kg: 3280, salesValue: 1298050, color: "hsl(var(--chart-1))" },
  { product: "Raspberry", value: 38, kg: 1480, salesValue: 806750, color: "hsl(var(--chart-2))" },
  { product: "Mixed Berries", value: 2, kg: 150, salesValue: 62400, color: "hsl(var(--chart-3))" },
];

const salesBySource = [
  { source: "Own Production", value: 72, kg: 3550, salesValue: 1562150, color: "hsl(var(--chart-1))" },
  { source: "Trading", value: 28, kg: 1040, salesValue: 354250, color: "hsl(var(--chart-4))" },
];

const salesByGrade = [
  { grade: "A", value: 68, kg: 3520, color: "hsl(var(--chart-1))" },
  { grade: "B", value: 24, kg: 1090, color: "hsl(var(--chart-2))" },
  { grade: "C", value: 8, kg: 150, color: "hsl(var(--chart-3))" },
];

const dailySalesTrend = [
  { date: "Oct 26", sales: 228450, volume: 510 },
  { date: "Oct 27", sales: 455150, volume: 1070 },
  { date: "Oct 28", sales: 235800, volume: 590 },
  { date: "Oct 29", sales: 343700, volume: 820 },
  { date: "Oct 30", sales: 382000, volume: 920 },
  { date: "Oct 31", sales: 440600, volume: 1050 },
];

const monthlySalesTrend = [
  { month: "Jun", sales: 8250000, volume: 19800 },
  { month: "Jul", sales: 9150000, volume: 21500 },
  { month: "Aug", sales: 10200000, volume: 23800 },
  { month: "Sep", sales: 11400000, volume: 26200 },
  { month: "Oct", sales: 12850000, volume: 28900 },
];

export const SalesMarketing = () => {
  const [selectedDateRange, setSelectedDateRange] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [selectedSource, setSelectedSource] = useState("all");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [selectedChannel, setSelectedChannel] = useState("all");
  const [selectedCustomer, setSelectedCustomer] = useState("all");
  const [timeView, setTimeView] = useState<"daily" | "monthly" | "yearly">("daily");

  // Calculate KPIs
  const totalSalesToday = salesTransactions
    .filter(t => t.date === "2025-10-31")
    .reduce((sum, t) => sum + t.total, 0);
  
  const totalSalesMonth = salesTransactions.reduce((sum, t) => sum + t.total, 0);
  const totalVolumeMonth = salesTransactions.reduce((sum, t) => sum + t.qty, 0);
  const avgRealisationMonth = totalSalesMonth / totalVolumeMonth;
  
  const gradeATransactions = salesTransactions.filter(t => t.grade === "A");
  const gradeAPercent = (gradeATransactions.reduce((sum, t) => sum + t.qty, 0) / totalVolumeMonth) * 100;
  
  const ownProductionTransactions = salesTransactions.filter(t => t.source === "Own Production");
  const ownProductionPercent = (ownProductionTransactions.reduce((sum, t) => sum + t.qty, 0) / totalVolumeMonth) * 100;
  const tradingPercent = 100 - ownProductionPercent;
  
  const citySales = salesByCity.sort((a, b) => b.salesValue - a.salesValue);
  const topCity = citySales[0];
  
  const productSales = salesByProduct.sort((a, b) => b.salesValue - a.salesValue);
  const bestSellingProduct = productSales[0];

  // Filter transactions
  const filteredTransactions = salesTransactions.filter(t => {
    if (selectedCity !== "all" && t.city !== selectedCity) return false;
    if (selectedProduct !== "all" && t.product !== selectedProduct) return false;
    if (selectedSource !== "all" && t.source !== selectedSource) return false;
    if (selectedGrade !== "all" && t.grade !== selectedGrade) return false;
    if (selectedChannel !== "all" && t.channel !== selectedChannel) return false;
    if (selectedCustomer !== "all" && t.customer !== selectedCustomer) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* TOP LAYER: KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Total Sales"
          value={`₹${(totalSalesMonth / 100000).toFixed(1)}L`}
          subtitle={`Today: ₹${(totalSalesToday / 100000).toFixed(1)}L | YTD: ₹${(totalSalesMonth * 8 / 100000).toFixed(1)}L`}
          icon={ShoppingCart}
          variant="success"
          trend={{ value: 18.5, label: "vs last month" }}
        />
        <MetricsCard
          title="Volume Sold"
          value={`${(totalVolumeMonth / 1000).toFixed(1)}k kg`}
          subtitle="This month"
          icon={TrendingUp}
          variant="blueberry"
          trend={{ value: 12.3, label: "vs target" }}
        />
        <MetricsCard
          title="Avg Realisation"
          value={`₹${avgRealisationMonth.toFixed(0)}/kg`}
          subtitle="Blended average"
          icon={TrendingUp}
          variant="raspberry"
        />
        <MetricsCard
          title="Grade A %"
          value={`${gradeAPercent.toFixed(1)}%`}
          subtitle={`${(gradeATransactions.reduce((s, t) => s + t.qty, 0) / 1000).toFixed(1)}k kg premium`}
          icon={Award}
          variant="success"
        />
        <MetricsCard
          title="Own Production %"
          value={`${ownProductionPercent.toFixed(1)}%`}
          subtitle={`${(ownProductionTransactions.reduce((s, t) => s + t.qty, 0) / 1000).toFixed(1)}k kg from farms`}
          icon={Factory}
          variant="success"
        />
        <MetricsCard
          title="Trading %"
          value={`${tradingPercent.toFixed(1)}%`}
          subtitle={`${((totalVolumeMonth - ownProductionTransactions.reduce((s, t) => s + t.qty, 0)) / 1000).toFixed(1)}k kg sourced`}
          icon={Package}
          variant="default"
        />
        <MetricsCard
          title="Top City"
          value={topCity.city}
          subtitle={`₹${(topCity.salesValue / 100000).toFixed(1)}L | ${topCity.volume} kg`}
          icon={MapPin}
          variant="default"
        />
        <MetricsCard
          title="Best-Selling Product"
          value={bestSellingProduct.product}
          subtitle={`₹${(bestSellingProduct.salesValue / 100000).toFixed(1)}L | ${bestSellingProduct.kg} kg`}
          icon={Package}
          variant="default"
        />
      </div>

      {/* MIDDLE LAYER: Tabbed Sections */}
      <Tabs defaultValue="city" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="city">By City</TabsTrigger>
          <TabsTrigger value="product">By Product</TabsTrigger>
          <TabsTrigger value="source">By Source</TabsTrigger>
          <TabsTrigger value="grade">By Grade</TabsTrigger>
          <TabsTrigger value="time">By Time</TabsTrigger>
        </TabsList>

        {/* By City Tab */}
        <TabsContent value="city" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <MapPin className="h-4 w-4" />
                  Sales by City (₹)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesByCity} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                    <YAxis dataKey="city" type="category" stroke="hsl(var(--muted-foreground))" width={80} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)"
                      }}
                      formatter={(value: number) => `₹${(value / 100000).toFixed(2)}L`}
                    />
                    <Bar dataKey="salesValue" fill="hsl(var(--chart-1))" name="Sales (₹)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-4 w-4" />
                  Volume by City (kg)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesByCity} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                    <YAxis dataKey="city" type="category" stroke="hsl(var(--muted-foreground))" width={80} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)"
                      }}
                      formatter={(value: number) => `${value.toLocaleString()} kg`}
                    />
                    <Bar dataKey="volume" fill="hsl(var(--chart-2))" name="Volume (kg)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">City-wise Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>City</TableHead>
                    <TableHead className="text-right">Sales Value (₹)</TableHead>
                    <TableHead className="text-right">Volume (kg)</TableHead>
                    <TableHead className="text-right">Avg Price (₹/kg)</TableHead>
                    <TableHead className="text-right">Share %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesByCity.map((city, idx) => {
                    const sharePercent = (city.salesValue / totalSalesMonth) * 100;
                    return (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{city.city}</TableCell>
                        <TableCell className="text-right font-semibold">₹{(city.salesValue / 100000).toFixed(2)}L</TableCell>
                        <TableCell className="text-right">{city.volume.toLocaleString()}</TableCell>
                        <TableCell className="text-right">₹{city.avgPrice}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={sharePercent >= 30 ? "default" : "secondary"}>
                            {sharePercent.toFixed(1)}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* By Product Tab */}
        <TabsContent value="product" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Package className="h-4 w-4" />
                  Product-wise Sales Distribution (%)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={salesByProduct}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ product, value }) => `${product}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {salesByProduct.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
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

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Product Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {salesByProduct.map((product, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: product.color }} />
                        <span className="font-medium">{product.product}</span>
                      </div>
                      <Badge variant={idx === 0 ? "default" : "secondary"}>
                        {product.value}%
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pl-6 text-sm">
                      <div>
                        <p className="text-muted-foreground">Volume</p>
                        <p className="font-semibold">{product.kg.toLocaleString()} kg</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Value</p>
                        <p className="font-semibold">₹{(product.salesValue / 100000).toFixed(2)}L</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* By Source Tab */}
        <TabsContent value="source" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Factory className="h-4 w-4" />
                  Source Split (Own Production vs Trading)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={salesBySource}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ source, value }) => `${source}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      innerRadius={50}
                    >
                      {salesBySource.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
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

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Source Profitability Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {salesBySource.map((source, idx) => {
                  const sourceTransactions = salesTransactions.filter(t => t.source === source.source);
                  const avgMargin = sourceTransactions.reduce((sum, t) => sum + t.margin, 0) / sourceTransactions.length;
                  
                  return (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: source.color }} />
                          <span className="font-medium">{source.source}</span>
                        </div>
                        <Badge variant={source.source === "Own Production" ? "default" : "secondary"}>
                          {source.value}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pl-6 text-sm">
                        <div>
                          <p className="text-muted-foreground">Volume</p>
                          <p className="font-semibold">{source.kg.toLocaleString()} kg</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Value</p>
                          <p className="font-semibold">₹{(source.salesValue / 100000).toFixed(2)}L</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Avg Margin</p>
                          <p className={`font-semibold ${avgMargin >= 40 ? "text-success" : "text-warning"}`}>
                            {avgMargin.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Source Performance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesBySource}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="source" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }}
                    formatter={(value: number) => `₹${(value / 100000).toFixed(2)}L`}
                  />
                  <Legend />
                  <Bar dataKey="salesValue" fill="hsl(var(--chart-1))" name="Sales Value (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* By Grade Tab */}
        <TabsContent value="grade" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Award className="h-4 w-4" />
                  Grade Distribution (%)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={salesByGrade}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ grade, value }) => `Grade ${grade}: ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {salesByGrade.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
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

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Grade Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {salesByGrade.map((grade, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: grade.color }} />
                        <span className="font-medium">Grade {grade.grade}</span>
                      </div>
                      <Badge variant={grade.grade === "A" ? "default" : "secondary"}>
                        {grade.value}%
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pl-6 text-sm">
                      <div>
                        <p className="text-muted-foreground">Volume</p>
                        <p className="font-semibold">{grade.kg.toLocaleString()} kg</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Value</p>
                        <p className="font-semibold">₹{((grade.kg * (grade.grade === "A" ? 430 : grade.grade === "B" ? 350 : 280)) / 100000).toFixed(2)}L</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* By Time Tab */}
        <TabsContent value="time" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Sales Trend</CardTitle>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant={timeView === "daily" ? "default" : "outline"}
                  onClick={() => setTimeView("daily")}
                >
                  Daily
                </Button>
                <Button 
                  size="sm" 
                  variant={timeView === "monthly" ? "default" : "outline"}
                  onClick={() => setTimeView("monthly")}
                >
                  Monthly
                </Button>
                <Button 
                  size="sm" 
                  variant={timeView === "yearly" ? "default" : "outline"}
                  onClick={() => setTimeView("yearly")}
                >
                  Yearly
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={timeView === "daily" ? dailySalesTrend : monthlySalesTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey={timeView === "daily" ? "date" : "month"} 
                    stroke="hsl(var(--muted-foreground))" 
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)"
                    }}
                    formatter={(value: number, name: string) => {
                      if (name === "Sales (₹)") return `₹${(value / 100000).toFixed(2)}L`;
                      return `${value.toLocaleString()} kg`;
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="sales" 
                    stroke="hsl(var(--chart-1))" 
                    strokeWidth={2} 
                    name="Sales (₹)"
                    dot={{ r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="volume" 
                    stroke="hsl(var(--chart-2))" 
                    strokeWidth={2} 
                    name="Volume (kg)"
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Filters Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Filter className="h-4 w-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Date Range</label>
              <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">City</label>
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  <SelectItem value="Mumbai">Mumbai</SelectItem>
                  <SelectItem value="Delhi">Delhi</SelectItem>
                  <SelectItem value="Bangalore">Bangalore</SelectItem>
                  <SelectItem value="Pune">Pune</SelectItem>
                  <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                  <SelectItem value="Chennai">Chennai</SelectItem>
                  <SelectItem value="Kolkata">Kolkata</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Product</label>
              <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  <SelectItem value="Blueberry">Blueberry</SelectItem>
                  <SelectItem value="Raspberry">Raspberry</SelectItem>
                  <SelectItem value="Mixed Berries">Mixed Berries</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Source</label>
              <Select value={selectedSource} onValueChange={setSelectedSource}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="Own Production">Own Production</SelectItem>
                  <SelectItem value="Trading">Trading</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Grade</label>
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  <SelectItem value="A">Grade A</SelectItem>
                  <SelectItem value="B">Grade B</SelectItem>
                  <SelectItem value="C">Grade C</SelectItem>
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
                  <SelectItem value="Retail">Retail</SelectItem>
                  <SelectItem value="B2B">B2B</SelectItem>
                  <SelectItem value="Export">Export</SelectItem>
                  <SelectItem value="Online">Online</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Customer</label>
              <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Customers</SelectItem>
                  <SelectItem value="Nature's Basket">Nature's Basket</SelectItem>
                  <SelectItem value="Premium Hotels">Premium Hotels</SelectItem>
                  <SelectItem value="Reliance Fresh">Reliance Fresh</SelectItem>
                  <SelectItem value="Dubai Exports">Dubai Exports</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* BOTTOM LAYER: Detailed Transaction Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Detailed Sales Log</CardTitle>
          <Badge variant="outline">{filteredTransactions.length} transactions</Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Product Type</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead className="text-right">Qty (kg)</TableHead>
                  <TableHead className="text-right">Unit Price (₹)</TableHead>
                  <TableHead className="text-right">Total (₹)</TableHead>
                  <TableHead>Channel</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((txn, idx) => (
                  <TableRow key={idx} className="hover:bg-muted/50">
                    <TableCell className="text-xs">{txn.date}</TableCell>
                    <TableCell className="text-xs font-medium">{txn.city}</TableCell>
                    <TableCell className="text-xs">{txn.customer}</TableCell>
                    <TableCell className="text-xs font-medium">{txn.product}</TableCell>
                    <TableCell className="text-xs">{txn.productType}</TableCell>
                    <TableCell className="text-xs">
                      <Badge 
                        variant={txn.source === "Own Production" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {txn.source}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={txn.grade === "A" ? "default" : txn.grade === "B" ? "secondary" : "outline"}
                        className="text-xs"
                      >
                        {txn.grade}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-xs">{txn.qty}</TableCell>
                    <TableCell className="text-right text-xs font-semibold">₹{txn.unitPrice}</TableCell>
                    <TableCell className="text-right text-xs font-bold">₹{txn.total.toLocaleString()}</TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="outline" className="text-xs">{txn.channel}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{txn.remarks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
