import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Package, Target, AlertCircle, Upload, Download } from 'lucide-react';
import { toast } from 'sonner';
import { raspberryQueries } from '@/lib/raspberryQueries';
import { excelSync } from '@/lib/excelSync';
import { RaspberryVariety, RaspberryDailyProduction } from '@/lib/supabase';
import { RaspberryDataTable } from './RaspberryDataTable';
import { RaspberrySyncPanel } from './RaspberrySyncPanel';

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

interface MonthlyData {
  month: string;
  total: number;
  varieties: Record<string, number>;
}

export const RaspberryProductionDB = () => {
  const [varieties, setVarieties] = useState<RaspberryVariety[]>([]);
  const [dailyProduction, setDailyProduction] = useState<RaspberryDailyProduction[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [syncLogId, setSyncLogId] = useState<string | null>(null);
  const [showSyncDialog, setShowSyncDialog] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [varietiesData, dailyData, metricsData] = await Promise.all([
        raspberryQueries.getAllVarieties(),
        raspberryQueries.getDailyProduction(),
        raspberryQueries.getDashboardMetrics(),
      ]);

      setVarieties(varietiesData);
      setDailyProduction(dailyData as any[]);
      setMetrics(metricsData);

      // Calculate monthly data
      const monthly = calculateMonthlyData(dailyData as any[], varietiesData);
      setMonthlyData(monthly);
    } catch (error) {
      toast.error('Failed to load data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMonthlyData = (data: any[], varietiesData: RaspberryVariety[]): MonthlyData[] => {
    const monthMap: Record<string, any> = {};
    const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25'];

    months.forEach(month => {
      monthMap[month] = { month, total: 0, varieties: {} };
      varietiesData.forEach(v => {
        monthMap[month].varieties[v.name] = 0;
      });
    });

    data?.forEach((record: any) => {
      const date = record.date;
      if (date) {
        const monthMatch = date.match(/(\d{4})-(\d{2})/);
        if (monthMatch) {
          const [, year, monthNum] = monthMatch;
          const monthIndex = parseInt(monthNum) - 4;
          if (monthIndex >= 0 && monthIndex < 9) {
            const month = months[monthIndex];
            if (monthMap[month]) {
              const variety = varietiesData.find(v => v.id === record.variety_id);
              if (variety) {
                monthMap[month].varieties[variety.name] = (monthMap[month].varieties[variety.name] || 0) + (record.total_kg || 0);
                monthMap[month].total += record.total_kg || 0;
              }
            }
          }
        }
      }
    });

    return months.map(m => monthMap[m]);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setSyncing(true);
      setShowSyncDialog(true);
      const result = await excelSync.importFromExcel(file);

      setSyncLogId(result.syncLogId);

      if (result.imported > 0) {
        toast.success(`Imported ${result.imported} records successfully`);
        await loadData();
      }

      if (result.conflicts > 0) {
        toast.info(`${result.conflicts} records had conflicts and were skipped`);
      }

      if (result.errors.length > 0) {
        toast.error(`${result.errors.length} records failed to import`);
      }
    } catch (error) {
      toast.error('Failed to import Excel file');
      console.error(error);
    } finally {
      setSyncing(false);
      event.target.value = '';
    }
  };

  const handleExportExcel = async () => {
    try {
      setSyncing(true);
      const blob = await excelSync.exportToExcel();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `raspberry-production-${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Excel file downloaded');
    } catch (error) {
      toast.error('Failed to export Excel file');
      console.error(error);
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading raspberry production data...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Filter data by selected month
  const filteredData = selectedMonth === 'all'
    ? dailyProduction
    : dailyProduction?.filter(p => p.date?.includes(selectedMonth));

  const qualityDistribution = varieties.length > 0 ? [
    { name: 'Good Quality', value: dailyProduction?.reduce((sum, p) => sum + (p.good_quality_kg || 0), 0) || 0 },
    { name: 'Small Size', value: dailyProduction?.reduce((sum, p) => sum + (p.small_size_kg || 0), 0) || 0 },
    { name: 'Red', value: dailyProduction?.reduce((sum, p) => sum + (p.red_kg || 0), 0) || 0 },
    { name: 'Process', value: dailyProduction?.reduce((sum, p) => sum + (p.process_kg || 0), 0) || 0 },
  ] : [];

  const varietyComparison = varieties.map(v => {
    const total = dailyProduction?.reduce((sum, p) => p.variety_id === v.id ? sum + (p.total_kg || 0) : sum, 0) || 0;
    const totalPlants = v.total_plants || 1;
    return {
      variety: v.name,
      production: total,
      yield: total > 0 ? (total * 1000) / totalPlants : 0,
    };
  });

  const topProductionDays = [...(dailyProduction || [])]
    .sort((a, b) => (b.total_kg || 0) - (a.total_kg || 0))
    .slice(0, 10)
    .map(d => ({
      date: d.date,
      production: d.total_kg,
    }));

  const cumulativeData = monthlyData.map((m, idx) => ({
    month: m.month,
    cumulative: monthlyData.slice(0, idx + 1).reduce((sum, d) => sum + d.total, 0),
    monthly: m.total,
  }));

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-success">
          <CardHeader className="pb-3">
            <CardDescription>Total Season Production</CardDescription>
            <CardTitle className="text-3xl">{(metrics?.totalProduction || 0).toFixed(2)} Kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-success">
              <TrendingUp className="h-4 w-4" />
              <span>Across all varieties</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <CardDescription>Average Daily Production</CardDescription>
            <CardTitle className="text-3xl">{(metrics?.averageDailyProduction || 0).toFixed(2)} Kg</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              <span>Per active day</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="pb-3">
            <CardDescription>Best Performing Variety</CardDescription>
            <CardTitle className="text-2xl">{metrics?.bestPerformingVariety || 'N/A'}</CardTitle>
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
            <CardTitle className="text-3xl">{(metrics?.overallProcessPercentage || 0).toFixed(1)}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4" />
              <span>Rejection rate</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Excel Import/Export and Filters */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium mb-2 block">Month Filter</label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  <SelectItem value="04">April 2025</SelectItem>
                  <SelectItem value="05">May 2025</SelectItem>
                  <SelectItem value="06">June 2025</SelectItem>
                  <SelectItem value="07">July 2025</SelectItem>
                  <SelectItem value="08">August 2025</SelectItem>
                  <SelectItem value="09">September 2025</SelectItem>
                  <SelectItem value="10">October 2025</SelectItem>
                  <SelectItem value="11">November 2025</SelectItem>
                  <SelectItem value="12">December 2025</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <label htmlFor="excel-upload">
              <Button asChild disabled={syncing}>
                <span>
                  <Upload className="mr-2 h-4 w-4" />
                  {syncing ? 'Syncing...' : 'Import Excel'}
                </span>
              </Button>
            </label>
            <input
              id="excel-upload"
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
              disabled={syncing}
            />

            <Button onClick={handleExportExcel} variant="outline" disabled={syncing}>
              <Download className="mr-2 h-4 w-4" />
              {syncing ? 'Exporting...' : 'Export Excel'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Data Management Tab */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="quality">Quality</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="manage">Manage Data</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Production Trends</CardTitle>
              <CardDescription>Total kg production by month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyData}>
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
              <CardDescription>Production across all varieties</CardDescription>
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
              <CardDescription>Season progress showing monthly and cumulative totals</CardDescription>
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

          <Card>
            <CardHeader>
              <CardTitle>Monthly Breakdown by Variety</CardTitle>
              <CardDescription>Stacked production comparison by month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {varieties.map((v, idx) => (
                    <Bar
                      key={v.id}
                      dataKey={`varieties.${v.name}`}
                      stackId="a"
                      fill={Object.values(COLORS)[idx % Object.values(COLORS).length]}
                      name={v.name}
                    />
                  ))}
                </BarChart>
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
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top 10 Production Days</CardTitle>
              <CardDescription>Peak harvest dates</CardDescription>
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

        {/* Manage Data Tab */}
        <TabsContent value="manage" className="space-y-6">
          <RaspberryDataTable
            data={filteredData}
            varieties={varieties}
            isLoading={loading}
            onDataChange={loadData}
          />
        </TabsContent>
      </Tabs>

      {/* Sync Panel */}
      <RaspberrySyncPanel />

      {/* Sync Status Dialog */}
      <AlertDialog open={showSyncDialog} onOpenChange={setShowSyncDialog}>
        <AlertDialogContent>
          <AlertDialogTitle>Excel Import Complete</AlertDialogTitle>
          <AlertDialogDescription>
            Your Excel file has been processed. The data has been synced to the database with Excel data taking priority.
          </AlertDialogDescription>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Close</AlertDialogCancel>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
