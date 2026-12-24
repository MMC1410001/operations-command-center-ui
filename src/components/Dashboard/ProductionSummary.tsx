import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MetricsCard } from "./MetricsCard";
import { RefreshCw, TrendingUp, Droplet, Users, Sprout, DollarSign, Upload } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { parseExcelFile, ProductionData } from "@/lib/excelParser";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const ProductionSummary = () => {
  const [productionData, setProductionData] = useState<ProductionData[]>([]);
  const [filteredData, setFilteredData] = useState<ProductionData[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [selectedCrop, setSelectedCrop] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const result = await parseExcelFile(file);
      setProductionData(result.productionData);
      setFilteredData(result.productionData);
      toast.success("Excel file uploaded successfully");
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Failed to upload Excel file");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let data = [...productionData];
    
    if (selectedMonth !== "all") {
      data = data.filter(d => d.month === selectedMonth);
    }
    
    if (selectedCrop !== "all") {
      data = data.filter(d => d.crop === selectedCrop);
    }
    
    setFilteredData(data);
  }, [selectedMonth, selectedCrop, productionData]);

  const totalProduction = filteredData.reduce((sum, d) => sum + d.production, 0);
  const avgWaterUsage = filteredData.length > 0 
    ? filteredData.reduce((sum, d) => sum + d.waterUsage, 0) / filteredData.length 
    : 0;
  const totalLabourCost = filteredData.reduce((sum, d) => sum + d.labourCost, 0);
  const totalFertilizerCost = filteredData.reduce((sum, d) => sum + d.fertilizerCost, 0);
  const totalIrrigationCost = filteredData.reduce((sum, d) => sum + d.irrigationCost, 0);
  const totalCost = totalLabourCost + totalFertilizerCost + totalIrrigationCost;
  const productionValue = totalProduction * 500;
  const netMargin = productionValue > 0 ? ((productionValue - totalCost) / productionValue) * 100 : 0;

  const months = [...new Set(productionData.map(d => d.month))];
  const crops = [...new Set(productionData.map(d => d.crop))];

  const costBreakdown = [
    { name: "Labour", value: totalLabourCost, color: "hsl(var(--primary))" },
    { name: "Fertilizer", value: totalFertilizerCost, color: "hsl(var(--success))" },
    { name: "Irrigation", value: totalIrrigationCost, color: "hsl(var(--blueberry))" },
  ];

  return (
    <div className="space-y-6">
      {/* Upload & Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center gap-4">
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button 
              onClick={() => fileInputRef.current?.click()} 
              disabled={loading}
              variant="default"
            >
              <Upload className={`h-4 w-4 mr-2 ${loading ? 'animate-pulse' : ''}`} />
              Upload Excel
            </Button>
            <div className="flex-1 min-w-[200px]">
              <Select value={selectedMonth} onValueChange={setSelectedMonth} disabled={productionData.length === 0}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  {months.map(month => (
                    <SelectItem key={month} value={month}>{month}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <Select value={selectedCrop} onValueChange={setSelectedCrop} disabled={productionData.length === 0}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Crops</SelectItem>
                  {crops.map(crop => (
                    <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {productionData.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Upload className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Data Available</h3>
              <p className="text-muted-foreground mb-4">Upload an Excel file to view production data and analytics</p>
              <Button onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Excel File
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <MetricsCard
          title="Total Production"
          value={`${totalProduction.toFixed(0)} kg`}
          subtitle="Current period"
          icon={Sprout}
          variant="success"
        />
        <MetricsCard
          title="Avg Water Usage"
          value={`${avgWaterUsage.toFixed(0)} L/kg`}
          subtitle="Efficiency metric"
          icon={Droplet}
          variant="blueberry"
        />
        <MetricsCard
          title="Labour Cost"
          value={`₹${(totalLabourCost / 1000).toFixed(1)}K`}
          subtitle="Total wages"
          icon={Users}
          variant="raspberry"
        />
        <MetricsCard
          title="Fertilizer Cost"
          value={`₹${(totalFertilizerCost / 1000).toFixed(1)}K`}
          subtitle="Input expenses"
          icon={TrendingUp}
          variant="warning"
        />
        <MetricsCard
          title="Net Margin"
          value={`${netMargin.toFixed(1)}%`}
          subtitle="Profitability"
          icon={DollarSign}
          variant="success"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart - Monthly Production Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Production Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="production" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  name="Production (kg)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart - Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={costBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {costBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bar Chart - Crop-wise Yield */}
        <Card>
          <CardHeader>
            <CardTitle>Crop-wise Yield Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={filteredData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="production" fill="hsl(var(--success))" name="Production (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Summary Table */}
        <Card>
          <CardHeader>
            <CardTitle>Production Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[300px] overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead>Crop</TableHead>
                    <TableHead className="text-right">Yield (kg)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{item.month}</TableCell>
                      <TableCell>{item.crop}</TableCell>
                      <TableCell className="text-right">{item.production.toFixed(1)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Yearly Total Summary */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle>Yearly Total Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Production</p>
              <p className="text-2xl font-bold text-foreground">{totalProduction.toFixed(0)} kg</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Labour Cost</p>
              <p className="text-2xl font-bold text-foreground">₹{(totalLabourCost / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Fertilizer Cost</p>
              <p className="text-2xl font-bold text-foreground">₹{(totalFertilizerCost / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Irrigation Cost</p>
              <p className="text-2xl font-bold text-foreground">₹{(totalIrrigationCost / 1000).toFixed(0)}K</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Net Margin</p>
              <p className="text-2xl font-bold text-success">{netMargin.toFixed(1)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>
        </>
      )}
    </div>
  );
};
