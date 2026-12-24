import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MapPin, Download, ZoomIn, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface Plot {
  plotId: string;
  locationName: string;
  areaHa: number;
  plantCount: number;
  yearPlanted: number;
  variety: string;
  densityPerHa: number;
  status: string;
  notes: string;
}

const mockPlots: Plot[] = [
  { plotId: "P-001", locationName: "Kanakpura North", areaHa: 8.5, plantCount: 28000, yearPlanted: 2021, variety: "Blueberry Duke", densityPerHa: 3294, status: "Mature", notes: "High yield block" },
  { plotId: "P-002", locationName: "Kanakpura North", areaHa: 3.2, plantCount: 10000, yearPlanted: 2022, variety: "Blueberry Draper", densityPerHa: 3125, status: "Mature", notes: "Premium quality" },
  { plotId: "P-003", locationName: "Kanakpura South", areaHa: 5.8, plantCount: 18000, yearPlanted: 2020, variety: "Raspberry Heritage", densityPerHa: 3103, status: "Mature", notes: "Needs replanting soon" },
  { plotId: "P-004", locationName: "Kanakpura South", areaHa: 4.5, plantCount: 15000, yearPlanted: 2023, variety: "Blueberry Legacy", densityPerHa: 3333, status: "Growing", notes: "New plantation" },
  { plotId: "P-005", locationName: "Kanakpura North", areaHa: 3.0, plantCount: 9000, yearPlanted: 2019, variety: "Raspberry Autumn Bliss", densityPerHa: 3000, status: "Aging", notes: "Replanting scheduled 2026" },
];

const getYearColor = (year: number) => {
  const age = 2025 - year;
  if (age <= 1) return "bg-emerald-500";
  if (age <= 2) return "bg-green-500";
  if (age <= 3) return "bg-blue-500";
  if (age <= 4) return "bg-amber-500";
  return "bg-red-500";
};

const getStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    "Mature": "default",
    "Growing": "secondary",
    "Aging": "destructive",
  };
  return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
};

export const FarmMap = () => {
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [selectedPlot, setSelectedPlot] = useState<Plot | null>(null);

  const locations = Array.from(new Set(mockPlots.map(p => p.locationName)));
  const filteredPlots = selectedLocation === "all" 
    ? mockPlots 
    : mockPlots.filter(p => p.locationName === selectedLocation);

  const locationStats = locations.map(loc => {
    const plots = mockPlots.filter(p => p.locationName === loc);
    return {
      name: loc,
      totalPlots: plots.length,
      totalPlants: plots.reduce((sum, p) => sum + p.plantCount, 0),
      totalArea: plots.reduce((sum, p) => sum + p.areaHa, 0),
      avgYear: Math.round(plots.reduce((sum, p) => sum + p.yearPlanted, 0) / plots.length),
      dominantVariety: plots.sort((a, b) => b.plantCount - a.plantCount)[0]?.variety || "Mixed",
    };
  });

  const handleExport = () => {
    const csv = [
      ["PlotID", "Location", "Area(ha)", "PlantCount", "YearPlanted", "Variety", "Density", "Status", "Notes"],
      ...filteredPlots.map(p => [
        p.plotId, p.locationName, p.areaHa, p.plantCount, p.yearPlanted, 
        p.variety, p.densityPerHa, p.status, p.notes
      ])
    ].map(row => row.join(",")).join("\n");
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "farm-plots.csv";
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Location KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {locationStats.map(loc => (
          <Card key={loc.name} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-2">{loc.name}</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Plants</p>
                    <p className="font-bold text-lg">{loc.totalPlants.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Plots</p>
                    <p className="font-bold text-lg">{loc.totalPlots}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Area</p>
                    <p className="font-bold text-lg">{loc.totalArea.toFixed(1)} ha</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Avg Year</p>
                    <p className="font-bold text-lg">{loc.avgYear}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Dominant: {loc.dominantVariety}
                </p>
              </div>
              <MapPin className="h-5 w-5 text-primary" />
            </div>
          </Card>
        ))}
      </div>

      {/* Interactive Map Visualization */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg">Farm Plot Map</h3>
            <p className="text-sm text-muted-foreground">Color-coded by planting year • Click plot for details</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map(loc => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Visual Plot Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-4">
          {filteredPlots.map(plot => (
            <button
              key={plot.plotId}
              onClick={() => setSelectedPlot(plot)}
              className={`relative p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                selectedPlot?.plotId === plot.plotId ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}
            >
              <div className={`absolute inset-0 ${getYearColor(plot.yearPlanted)} opacity-20 rounded-lg`} />
              <div className="relative">
                <p className="font-bold text-sm mb-1">{plot.plotId}</p>
                <p className="text-xs text-muted-foreground mb-2">{plot.areaHa} ha</p>
                <div className={`w-full h-1 ${getYearColor(plot.yearPlanted)} rounded-full mb-2`} />
                <p className="text-xs font-medium">{plot.plantCount.toLocaleString()} plants</p>
                <p className="text-xs text-muted-foreground">{plot.yearPlanted}</p>
                {2025 - plot.yearPlanted >= 5 && (
                  <AlertTriangle className="absolute top-2 right-2 h-4 w-4 text-destructive" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs flex-wrap">
          <span className="font-medium">Age:</span>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-emerald-500 rounded" />
            <span>0-1 yr</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded" />
            <span>1-2 yr</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded" />
            <span>2-3 yr</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-amber-500 rounded" />
            <span>3-4 yr</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded" />
            <span>5+ yr</span>
          </div>
        </div>
      </Card>

      {/* Selected Plot Detail Panel */}
      {selectedPlot && (
        <Card className="p-6 bg-accent/50">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg mb-1">Plot Details: {selectedPlot.plotId}</h3>
              <p className="text-sm text-muted-foreground">{selectedPlot.locationName}</p>
            </div>
            {getStatusBadge(selectedPlot.status)}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Area</p>
              <p className="font-semibold">{selectedPlot.areaHa} ha</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Plant Count</p>
              <p className="font-semibold">{selectedPlot.plantCount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Year Planted</p>
              <p className="font-semibold">{selectedPlot.yearPlanted}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Density</p>
              <p className="font-semibold">{selectedPlot.densityPerHa}/ha</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Variety</p>
              <p className="font-semibold">{selectedPlot.variety}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Age</p>
              <p className="font-semibold">{2025 - selectedPlot.yearPlanted} years</p>
            </div>
          </div>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-1">Notes</p>
            <p className="text-sm">{selectedPlot.notes}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">View Production History</Button>
            <Button variant="outline" size="sm">View Inventory Batches</Button>
            <Button variant="outline" size="sm">View Cost Analysis</Button>
          </div>
        </Card>
      )}

      {/* Plot Table */}
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-4">All Plots</h3>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plot ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Area (ha)</TableHead>
                <TableHead>Plants</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Variety</TableHead>
                <TableHead>Density</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPlots.map(plot => (
                <TableRow 
                  key={plot.plotId}
                  className="cursor-pointer hover:bg-accent"
                  onClick={() => setSelectedPlot(plot)}
                >
                  <TableCell className="font-medium">
                    {plot.plotId}
                    {2025 - plot.yearPlanted >= 5 && (
                      <AlertTriangle className="inline ml-2 h-4 w-4 text-destructive" />
                    )}
                  </TableCell>
                  <TableCell>{plot.locationName}</TableCell>
                  <TableCell>{plot.areaHa}</TableCell>
                  <TableCell>{plot.plantCount.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 ${getYearColor(plot.yearPlanted)} rounded`} />
                      {plot.yearPlanted}
                    </div>
                  </TableCell>
                  <TableCell>{plot.variety}</TableCell>
                  <TableCell>{plot.densityPerHa}</TableCell>
                  <TableCell>{getStatusBadge(plot.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};