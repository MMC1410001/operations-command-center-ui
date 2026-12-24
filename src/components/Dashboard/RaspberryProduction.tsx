import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { TrendingUp, Package, Target, AlertCircle, Upload } from "lucide-react";
import { parseRaspberryData, RaspberryData } from "@/lib/raspberryDataParser";
import { toast } from "sonner";

const COLORS = {
  primary: '#10b981',
  secondary: '#34d399',
  accent: '#059669',
  warning: '#f59e0b',
  danger: '#ef4444',
  chart1: '#10b981',
  chart2: '#3b82f6',
  chart3: '#8b5cf6',
  chart4: '#f59e0b',
  chart5: '#ef4444',
};

export const RaspberryProduction = () => {
  const [data, setData] = useState<RaspberryData | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedVariety, setSelectedVariety] = useState<string>("all");
  const [dateRange, setDateRange] = useState<string>("all");

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const raspberryData = await parseRaspberryData(file);
      setData(raspberryData);
      toast.success("Excel file loaded successfully!");
    } catch (error) {
      console.error('Error loading raspberry data:', error);
      toast.error("Failed to load Excel file. Please check the file format.");
    } finally {
      setLoading(false);
    }
  };

  if (!data && !loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Upload Raspberry Production Data</CardTitle>
          <CardDescription>Upload your Excel file to view production analytics</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <Upload className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground text-center">
              Upload the "RB Crop Production Details 25-26" Excel file to view comprehensive analytics
            </p>
            <label htmlFor="file-upload">
              <Button asChild>
                <span>
                  <Upload className="mr-2 h-4 w-4" />
                  Choose Excel File
                </span>
              </Button>
            </label>
            <input
              id="file-upload"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading raspberry production data...</p>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const monthlyTrendData = data.monthlyProduction.map(m => ({
    month: m.month,
    total: m.total,
    ...Object.fromEntries(
      Object.entries(m.varieties).map(([name, values]) => [name, values.total])
    )
  }));

  const qualityDistribution = [
    { name: 'Good Quality', value: data.varietyPerformance.reduce((sum, v) => sum + v.qualityDistribution.goodQuality, 0) },
    { name: 'Small Size', value: data.varietyPerformance.reduce((sum, v) => sum + v.qualityDistribution.smallSize, 0) },
    { name: 'Red', value: data.varietyPerformance.reduce((sum, v) => sum + v.qualityDistribution.red, 0) },
    { name: 'Process', value: data.varietyPerformance.reduce((sum, v) => sum + v.qualityDistribution.process, 0) },
  ];

  const varietyComparison = data.varietyPerformance.map(v => ({
    variety: v.variety,
    production: v.totalKg,
    yield: v.yieldPerPlant,
  }));

  const processPercentageData = data.varietyPerformance.map(v => ({
    variety: v.variety,
    processPercentage: v.processPercentage,
  }));

  // Top 10 production days
  const topProductionDays = [...data.dailyProduction]
    .sort((a, b) => b.total - a.total)
    .slice(0, 10)
    .map(d => ({
      date: d.date,
      production: d.total
    }));

  // Cumulative production
  const cumulativeData = data.monthlyProduction.reduce((acc, curr, idx) => {
    const cumulative = idx === 0 ? curr.total : acc[idx - 1].cumulative + curr.total;
    acc.push({
      month: curr.month,
      cumulative: cumulative,
      monthly: curr.total
    });
    return acc;
  }, [] as any[]);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-success">
          <CardHeader className="pb-3">
            <CardDescription>Total Season Production</CardDescription>
            <CardTitle className="text-3xl">{data.totalProduction.toFixed(2)} Kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-success">
              <TrendingUp className="h-4 w-4" />
              <span>Across all varieties</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blueberry">
          <CardHeader className="pb-3">
            <CardDescription>Average Daily Production</CardDescription>
            <CardTitle className="text-3xl">{data.averageDailyProduction.toFixed(2)} Kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              <span>Per active day</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-raspberry">
          <CardHeader className="pb-3">
            <CardDescription>Best Performing Variety</CardDescription>
            <CardTitle className="text-2xl">{data.bestPerformingVariety}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Target className="h-4 w-4" />
              <span>Highest total production</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardHeader className="pb-3">
            <CardDescription>Overall Process %</CardDescription>
            <CardTitle className="text-3xl">{data.overallProcessPercentage.toFixed(1)}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4" />
              <span>Rejection rate</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium mb-2 block">Variety Filter</label>
              <Select value={selectedVariety} onValueChange={setSelectedVariety}>
                <SelectTrigger>
                  <SelectValue placeholder="Select variety" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Varieties</SelectItem>
                  {data.varietyPerformance.map(v => (
                    <SelectItem key={v.variety} value={v.variety}>{v.variety}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium mb-2 block">Date Range</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Season</SelectItem>
                  <SelectItem value="q1">Q1 (Apr-Jun)</SelectItem>
                  <SelectItem value="q2">Q2 (Jul-Sep)</SelectItem>
                  <SelectItem value="q3">Q3 (Oct-Dec)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="quality">Quality</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Production Trends</CardTitle>
              <CardDescription>Total kg production across all varieties by month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="total" stroke={COLORS.primary} strokeWidth={3} name="Total Production (Kg)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Variety Comparison</CardTitle>
              <CardDescription>Production comparison across all raspberry varieties</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={varietyComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="variety" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="production" fill={COLORS.chart1} name="Total Production (Kg)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cumulative Production Growth</CardTitle>
              <CardDescription>Season progress showing cumulative production</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={cumulativeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="cumulative" stroke={COLORS.chart2} fill={COLORS.chart2} fillOpacity={0.6} name="Cumulative (Kg)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quality Tab */}
        <TabsContent value="quality" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quality Grade Distribution</CardTitle>
              <CardDescription>Breakdown of production by quality grade</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={qualityDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={(entry) => `${entry.name}: ${entry.value.toFixed(0)} Kg`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {qualityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index % Object.values(COLORS).length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Process Percentage by Variety</CardTitle>
              <CardDescription>Comparison of rejection rates across varieties</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={processPercentageData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="variety" type="category" width={120} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="processPercentage" fill={COLORS.warning} name="Process %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Yield Per Plant by Variety</CardTitle>
              <CardDescription>Grams per plant performance comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={varietyComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="variety" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="yield" fill={COLORS.chart3} name="Yield (g/plant)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top 10 Production Days</CardTitle>
              <CardDescription>Peak harvest dates this season</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={topProductionDays}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="production" fill={COLORS.chart4} name="Production (Kg)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Variety Production Over Time</CardTitle>
              <CardDescription>Stacked comparison of variety performance by month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {data.varietyPerformance.map((v, idx) => (
                    <Bar 
                      key={v.variety} 
                      dataKey={v.variety} 
                      stackId="a" 
                      fill={Object.values(COLORS)[idx % Object.values(COLORS).length]} 
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly vs Cumulative</CardTitle>
              <CardDescription>Monthly production alongside cumulative growth</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={cumulativeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="monthly" stroke={COLORS.chart1} name="Monthly (Kg)" />
                  <Line type="monotone" dataKey="cumulative" stroke={COLORS.chart5} name="Cumulative (Kg)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Details Tab */}
        <TabsContent value="details" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Variety Performance Summary</CardTitle>
              <CardDescription>Detailed metrics for each variety</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.varietyPerformance.map((variety) => (
                  <div key={variety.variety} className="border rounded-lg p-4">
                    <h4 className="font-semibold text-lg mb-3">{variety.variety}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Production</p>
                        <p className="font-semibold text-lg">{variety.totalKg.toFixed(2)} Kg</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Yield/Plant</p>
                        <p className="font-semibold text-lg">{variety.yieldPerPlant.toFixed(2)} g</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Process %</p>
                        <p className="font-semibold text-lg">{variety.processPercentage.toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Good Quality</p>
                        <p className="font-semibold text-lg">{variety.qualityDistribution.goodQuality.toFixed(2)} Kg</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
