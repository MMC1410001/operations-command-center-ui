import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MetricsCard } from "./MetricsCard";
import { Thermometer, Droplets, Sun, Plus, Download, TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

// Mock environment data
const polyhouseData = [
  { time: "8 AM", temp: 18.5, humidity: 72, lux: 12000, operator: "Ramesh K", notes: "Morning check" },
  { time: "10 AM", temp: 22.3, humidity: 68, lux: 28000, operator: "Ramesh K", notes: "" },
  { time: "12 PM", temp: 26.8, humidity: 62, lux: 45000, operator: "Suresh P", notes: "Peak light" },
  { time: "2 PM", temp: 28.2, humidity: 58, lux: 42000, operator: "Suresh P", notes: "" },
  { time: "4 PM", temp: 25.1, humidity: 64, lux: 32000, operator: "Suresh P", notes: "" },
  { time: "6 PM", temp: 21.4, humidity: 70, lux: 18000, operator: "Ramesh K", notes: "Evening check" },
];

const shadeNetData = [
  { time: "8 AM", temp: 16.2, humidity: 78, lux: 8000, operator: "Ramesh K", notes: "Morning check" },
  { time: "10 AM", temp: 19.8, humidity: 72, lux: 18000, operator: "Ramesh K", notes: "" },
  { time: "12 PM", temp: 24.5, humidity: 65, lux: 28000, operator: "Suresh P", notes: "" },
  { time: "2 PM", temp: 26.1, humidity: 61, lux: 26000, operator: "Suresh P", notes: "" },
  { time: "4 PM", temp: 23.3, humidity: 67, lux: 20000, operator: "Suresh P", notes: "" },
  { time: "6 PM", temp: 19.7, humidity: 74, lux: 12000, operator: "Ramesh K", notes: "Evening check" },
];

const outsideData = [
  { time: "8 AM", temp: 14.8, humidity: 82, lux: 15000, operator: "Ramesh K", notes: "Morning check" },
  { time: "10 AM", temp: 18.5, humidity: 75, lux: 35000, operator: "Ramesh K", notes: "" },
  { time: "12 PM", temp: 23.2, humidity: 68, lux: 65000, operator: "Suresh P", notes: "Full sun" },
  { time: "2 PM", temp: 24.8, humidity: 64, lux: 62000, operator: "Suresh P", notes: "" },
  { time: "4 PM", temp: 22.1, humidity: 69, lux: 42000, operator: "Suresh P", notes: "" },
  { time: "6 PM", temp: 18.3, humidity: 76, lux: 22000, operator: "Ramesh K", notes: "Evening check" },
];

// Trend data for charts
const trendData = [
  { time: "8 AM", polyhouseTemp: 18.5, shadeNetTemp: 16.2, outsideTemp: 14.8, polyhouseHum: 72, shadeNetHum: 78, outsideHum: 82, polyhouseLux: 12, shadeNetLux: 8, outsideLux: 15 },
  { time: "10 AM", polyhouseTemp: 22.3, shadeNetTemp: 19.8, outsideTemp: 18.5, polyhouseHum: 68, shadeNetHum: 72, outsideHum: 75, polyhouseLux: 28, shadeNetLux: 18, outsideLux: 35 },
  { time: "12 PM", polyhouseTemp: 26.8, shadeNetTemp: 24.5, outsideTemp: 23.2, polyhouseHum: 62, shadeNetHum: 65, outsideHum: 68, polyhouseLux: 45, shadeNetLux: 28, outsideLux: 65 },
  { time: "2 PM", polyhouseTemp: 28.2, shadeNetTemp: 26.1, outsideTemp: 24.8, polyhouseHum: 58, shadeNetHum: 61, outsideHum: 64, polyhouseLux: 42, shadeNetLux: 26, outsideLux: 62 },
  { time: "4 PM", polyhouseTemp: 25.1, shadeNetTemp: 23.3, outsideTemp: 22.1, polyhouseHum: 64, shadeNetHum: 67, outsideHum: 69, polyhouseLux: 32, shadeNetLux: 20, outsideLux: 42 },
  { time: "6 PM", polyhouseTemp: 21.4, shadeNetTemp: 19.7, outsideTemp: 18.3, polyhouseHum: 70, shadeNetHum: 74, outsideHum: 76, polyhouseLux: 18, shadeNetLux: 12, outsideLux: 22 },
];

export const EnvironmentMonitoring = () => {
  const [selectedDate, setSelectedDate] = useState("2024-10-31");
  const [selectedZone, setSelectedZone] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("today");
  const [showTemp, setShowTemp] = useState(true);
  const [showHumidity, setShowHumidity] = useState(true);
  const [showLux, setShowLux] = useState(true);

  // Calculate KPIs
  const allData = [...polyhouseData, ...shadeNetData, ...outsideData];
  const avgTemp = (allData.reduce((sum, d) => sum + d.temp, 0) / allData.length).toFixed(1);
  const avgHumidity = (allData.reduce((sum, d) => sum + d.humidity, 0) / allData.length).toFixed(1);
  const avgLux = Math.round(allData.reduce((sum, d) => sum + d.lux, 0) / allData.length);
  const maxTemp = Math.max(...allData.map(d => d.temp)).toFixed(1);
  const minTemp = Math.min(...allData.map(d => d.temp)).toFixed(1);

  const polyhouseAvgTemp = (polyhouseData.reduce((sum, d) => sum + d.temp, 0) / polyhouseData.length).toFixed(1);
  const shadeNetAvgTemp = (shadeNetData.reduce((sum, d) => sum + d.temp, 0) / shadeNetData.length).toFixed(1);
  const outsideAvgTemp = (outsideData.reduce((sum, d) => sum + d.temp, 0) / outsideData.length).toFixed(1);

  const handleExport = () => {
    // Simple CSV export simulation
    console.log("Exporting data to CSV...");
  };

  const getTempColor = (temp: number) => {
    if (temp > 28) return "text-red-600";
    if (temp < 16) return "text-blue-600";
    return "text-foreground";
  };

  const getHumidityColor = (humidity: number) => {
    if (humidity > 75) return "text-blue-600";
    if (humidity < 60) return "text-orange-600";
    return "text-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Date:</label>
            <Select value={selectedDate} onValueChange={setSelectedDate}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024-10-31">Oct 31, 2024</SelectItem>
                <SelectItem value="2024-10-30">Oct 30, 2024</SelectItem>
                <SelectItem value="2024-10-29">Oct 29, 2024</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Zone:</label>
            <Select value={selectedZone} onValueChange={setSelectedZone}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zones</SelectItem>
                <SelectItem value="polyhouse">Polyhouse</SelectItem>
                <SelectItem value="shadenet">Shade Net</SelectItem>
                <SelectItem value="outside">Outside</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Time Range:</label>
            <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last 7 Days</SelectItem>
                <SelectItem value="month">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="ml-auto flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Reading
            </Button>
          </div>
        </div>
      </Card>

      {/* Top Layer - KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <MetricsCard
          title="Avg Temperature"
          value={`${avgTemp}°C`}
          subtitle="All zones"
          icon={Thermometer}
          variant="blueberry"
        />
        <MetricsCard
          title="Avg Humidity"
          value={`${avgHumidity}%`}
          subtitle="All zones"
          icon={Droplets}
          variant="raspberry"
        />
        <MetricsCard
          title="Avg Light Intensity"
          value={`${(avgLux / 1000).toFixed(1)}k lx`}
          subtitle="All zones"
          icon={Sun}
          variant="blueberry"
        />
        <MetricsCard
          title="Max Temperature"
          value={`${maxTemp}°C`}
          subtitle="Peak today"
          icon={TrendingUp}
          variant="raspberry"
          trend={{ value: 2.1, label: "vs yesterday" }}
        />
        <MetricsCard
          title="Min Temperature"
          value={`${minTemp}°C`}
          subtitle="Low today"
          icon={TrendingDown}
          variant="blueberry"
          trend={{ value: -1.3, label: "vs yesterday" }}
        />
      </div>

      {/* Zone-specific KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">Polyhouse</h4>
            <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">Active</Badge>
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Temp:</span>
              <span className="font-medium">{polyhouseAvgTemp}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Humidity:</span>
              <span className="font-medium">65.5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Lux:</span>
              <span className="font-medium">29.5k</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-green-500">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">Shade Net</h4>
            <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Active</Badge>
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Temp:</span>
              <span className="font-medium">{shadeNetAvgTemp}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Humidity:</span>
              <span className="font-medium">69.5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Lux:</span>
              <span className="font-medium">18.7k</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-gray-500">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground">Outside</h4>
            <Badge className="bg-gray-500/10 text-gray-700 border-gray-500/20">Reference</Badge>
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Temp:</span>
              <span className="font-medium">{outsideAvgTemp}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Humidity:</span>
              <span className="font-medium">72.3%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Lux:</span>
              <span className="font-medium">40.2k</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Middle Layer - Tabbed Zone Data */}
      <Tabs defaultValue="polyhouse" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="polyhouse">Polyhouse</TabsTrigger>
          <TabsTrigger value="shadenet">Shade Net</TabsTrigger>
          <TabsTrigger value="outside">Outside</TabsTrigger>
        </TabsList>

        <TabsContent value="polyhouse">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">Polyhouse Readings</h3>
                <p className="text-sm text-muted-foreground">6 fixed time points per day</p>
              </div>
              <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">Controlled Environment</Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Temperature (°C)</TableHead>
                    <TableHead>Humidity (%)</TableHead>
                    <TableHead>Lux (lx)</TableHead>
                    <TableHead>Operator</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {polyhouseData.map((reading, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{reading.time}</TableCell>
                      <TableCell className={getTempColor(reading.temp)}>{reading.temp}</TableCell>
                      <TableCell className={getHumidityColor(reading.humidity)}>{reading.humidity}</TableCell>
                      <TableCell>{reading.lux.toLocaleString()}</TableCell>
                      <TableCell>{reading.operator}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{reading.notes || "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="shadenet">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">Shade Net Readings</h3>
                <p className="text-sm text-muted-foreground">6 fixed time points per day</p>
              </div>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Partial Shade</Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Temperature (°C)</TableHead>
                    <TableHead>Humidity (%)</TableHead>
                    <TableHead>Lux (lx)</TableHead>
                    <TableHead>Operator</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shadeNetData.map((reading, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{reading.time}</TableCell>
                      <TableCell className={getTempColor(reading.temp)}>{reading.temp}</TableCell>
                      <TableCell className={getHumidityColor(reading.humidity)}>{reading.humidity}</TableCell>
                      <TableCell>{reading.lux.toLocaleString()}</TableCell>
                      <TableCell>{reading.operator}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{reading.notes || "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="outside">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">Outside Readings</h3>
                <p className="text-sm text-muted-foreground">6 fixed time points per day</p>
              </div>
              <Badge className="bg-gray-500/10 text-gray-700 border-gray-500/20">Open Field</Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Temperature (°C)</TableHead>
                    <TableHead>Humidity (%)</TableHead>
                    <TableHead>Lux (lx)</TableHead>
                    <TableHead>Operator</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {outsideData.map((reading, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{reading.time}</TableCell>
                      <TableCell className={getTempColor(reading.temp)}>{reading.temp}</TableCell>
                      <TableCell className={getHumidityColor(reading.humidity)}>{reading.humidity}</TableCell>
                      <TableCell>{reading.lux.toLocaleString()}</TableCell>
                      <TableCell>{reading.operator}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{reading.notes || "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Bottom Layer - Multi-line Charts */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Environmental Trends by Zone</h3>
          <div className="flex gap-2">
            <Button
              variant={showTemp ? "default" : "outline"}
              size="sm"
              onClick={() => setShowTemp(!showTemp)}
            >
              Temperature
            </Button>
            <Button
              variant={showHumidity ? "default" : "outline"}
              size="sm"
              onClick={() => setShowHumidity(!showHumidity)}
            >
              Humidity
            </Button>
            <Button
              variant={showLux ? "default" : "outline"}
              size="sm"
              onClick={() => setShowLux(!showLux)}
            >
              Light (k lx)
            </Button>
          </div>
        </div>

        {showTemp && (
          <div className="mb-8">
            <h4 className="text-sm font-semibold mb-3">Temperature (°C)</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="time" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="polyhouseTemp" stroke="#3b82f6" name="Polyhouse" strokeWidth={2} />
                <Line type="monotone" dataKey="shadeNetTemp" stroke="#22c55e" name="Shade Net" strokeWidth={2} />
                <Line type="monotone" dataKey="outsideTemp" stroke="#6b7280" name="Outside" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {showHumidity && (
          <div className="mb-8">
            <h4 className="text-sm font-semibold mb-3">Humidity (%)</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="time" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="polyhouseHum" stroke="#3b82f6" name="Polyhouse" strokeWidth={2} />
                <Line type="monotone" dataKey="shadeNetHum" stroke="#22c55e" name="Shade Net" strokeWidth={2} />
                <Line type="monotone" dataKey="outsideHum" stroke="#6b7280" name="Outside" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {showLux && (
          <div>
            <h4 className="text-sm font-semibold mb-3">Light Intensity (k lx)</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="time" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="polyhouseLux" stroke="#3b82f6" name="Polyhouse" strokeWidth={2} />
                <Line type="monotone" dataKey="shadeNetLux" stroke="#22c55e" name="Shade Net" strokeWidth={2} />
                <Line type="monotone" dataKey="outsideLux" stroke="#6b7280" name="Outside" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </Card>
    </div>
  );
};
