import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { MapPin, Layers, Download, Search, X, ZoomIn, ZoomOut } from "lucide-react";

// Mock plot data
const mockPlots = [
  {
    plotId: "SH-A1-01",
    locationName: "Shivne A1",
    coordinates: [73.8567, 18.5204], // [lng, lat]
    bounds: [[73.8567, 18.5204], [73.8577, 18.5214]],
    area: 2.5,
    yearPlanted: 2023,
    variety: "Blueberry - Duke",
    plantCount: 5000,
    plantingDensity: 2000,
    plantingDate: "2023-05-15",
    healthScore: 88,
    yieldPotential: 18500,
    primaryStage: "Fruiting",
    irrigationZoneId: "IZ-SH-A1",
    valveIds: ["V-SH-M01", "V-SH-F01", "V-SH-D01"],
    inventoryLocationIds: ["INV-SH-A1-01"],
    tags: ["organic"],
    notes: "Main production block",
  },
  {
    plotId: "SH-A1-02",
    locationName: "Shivne A1",
    coordinates: [73.8577, 18.5204],
    bounds: [[73.8577, 18.5204], [73.8587, 18.5214]],
    area: 2.3,
    yearPlanted: 2023,
    variety: "Blueberry - Bluecrop",
    plantCount: 4600,
    plantingDensity: 2000,
    plantingDate: "2023-05-20",
    healthScore: 85,
    yieldPotential: 17800,
    primaryStage: "Fruiting",
    irrigationZoneId: "IZ-SH-A1",
    valveIds: ["V-SH-M01", "V-SH-F01", "V-SH-D02"],
    inventoryLocationIds: ["INV-SH-A1-02"],
    tags: ["organic"],
    notes: "Secondary production block",
  },
  {
    plotId: "MU-B2-01",
    locationName: "Mulshi B2",
    coordinates: [73.8567, 18.5224],
    bounds: [[73.8567, 18.5224], [73.8577, 18.5234]],
    area: 3.0,
    yearPlanted: 2024,
    variety: "Raspberry - Heritage",
    plantCount: 6000,
    plantingDensity: 2000,
    plantingDate: "2024-09-01",
    healthScore: 82,
    yieldPotential: 15200,
    primaryStage: "Differentiation",
    irrigationZoneId: "IZ-MU-B2",
    valveIds: ["V-MU-M01", "V-MU-F01"],
    inventoryLocationIds: ["INV-MU-B2-01"],
    tags: ["trial"],
    notes: "New raspberry trial block",
  },
  {
    plotId: "MU-B2-02",
    locationName: "Mulshi B2",
    coordinates: [73.8577, 18.5224],
    bounds: [[73.8577, 18.5224], [73.8587, 18.5234]],
    area: 2.8,
    yearPlanted: 2024,
    variety: "Raspberry - Autumn Bliss",
    plantCount: 5600,
    plantingDensity: 2000,
    plantingDate: "2024-09-05",
    healthScore: 80,
    yieldPotential: 14800,
    primaryStage: "Vegetative",
    irrigationZoneId: "IZ-MU-B2",
    valveIds: ["V-MU-M01", "V-MU-F01"],
    inventoryLocationIds: ["INV-MU-B2-02"],
    tags: ["trial"],
    notes: "Autumn variety trial",
  },
  {
    plotId: "SH-A2-01",
    locationName: "Shivne A2",
    coordinates: [73.8567, 18.5244],
    bounds: [[73.8567, 18.5244], [73.8577, 18.5254]],
    area: 1.8,
    yearPlanted: 2019,
    variety: "Blueberry - Legacy",
    plantCount: 3600,
    plantingDensity: 2000,
    plantingDate: "2019-06-10",
    healthScore: 68,
    yieldPotential: 12500,
    primaryStage: "Flowering",
    irrigationZoneId: "IZ-SH-A2",
    valveIds: ["V-SH-M02"],
    inventoryLocationIds: ["INV-SH-A2-01"],
    tags: [],
    notes: "Older block, needs replanting consideration",
  },
];

const getColorByYearPlanted = (year: number) => {
  const age = new Date().getFullYear() - year;
  if (age <= 1) return "#22c55e";
  if (age <= 3) return "#84cc16";
  if (age <= 5) return "#eab308";
  return "#ef4444";
};

const getColorByHealthScore = (score: number) => {
  if (score >= 85) return "#22c55e";
  if (score >= 75) return "#84cc16";
  if (score >= 65) return "#eab308";
  return "#ef4444";
};

const getColorByStage = (stage: string) => {
  switch (stage) {
    case "Vegetative": return "#22c55e";
    case "Differentiation": return "#eab308";
    case "Flowering": return "#ec4899";
    case "Fruiting": return "#a855f7";
    default: return "#6b7280";
  }
};

const getColorByYield = (yieldPotential: number) => {
  if (yieldPotential >= 18000) return "#a855f7";
  if (yieldPotential >= 16000) return "#22c55e";
  if (yieldPotential >= 14000) return "#eab308";
  return "#ef4444";
};

export const FarmMapView = () => {
  const [selectedPlot, setSelectedPlot] = useState<typeof mockPlots[0] | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [colorAttribute, setColorAttribute] = useState<"yearPlanted" | "healthScore" | "stage" | "yield">("healthScore");
  const [opacity, setOpacity] = useState([70]);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [zoom, setZoom] = useState(1);
  const [hoveredPlot, setHoveredPlot] = useState<string | null>(null);

  const getPlotColor = (plot: typeof mockPlots[0]) => {
    switch (colorAttribute) {
      case "yearPlanted": return getColorByYearPlanted(plot.yearPlanted);
      case "healthScore": return getColorByHealthScore(plot.healthScore);
      case "stage": return getColorByStage(plot.primaryStage);
      case "yield": return getColorByYield(plot.yieldPotential);
      default: return "#6b7280";
    }
  };

  const filteredPlots = mockPlots.filter(plot => {
    const matchesSearch = searchQuery === "" || 
      plot.plotId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plot.variety.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = locationFilter === "all" || plot.locationName === locationFilter;
    return matchesSearch && matchesLocation;
  });

  const locations = Array.from(new Set(mockPlots.map(p => p.locationName)));
  const locationStats = locations.map(location => {
    const plots = mockPlots.filter(p => p.locationName === location);
    const totalPlots = plots.length;
    const totalPlants = plots.reduce((sum, p) => sum + p.plantCount, 0);
    const years = plots.map(p => p.yearPlanted);
    const avgYear = (years.reduce((sum, y) => sum + y, 0) / years.length).toFixed(0);
    const varieties = plots.map(p => p.variety.split(" - ")[0]);
    const dominantVariety = varieties.sort((a, b) =>
      varieties.filter(v => v === a).length - varieties.filter(v => v === b).length
    ).pop();
    
    return {
      location,
      totalPlots,
      totalPlants,
      avgYear,
      dominantVariety,
    };
  });

  const handlePlotClick = (plot: typeof mockPlots[0]) => {
    setSelectedPlot(plot);
    setIsDetailOpen(true);
  };

  const getLegendItems = () => {
    switch (colorAttribute) {
      case "healthScore":
        return [
          { color: "#22c55e", label: "85-100 (Excellent)" },
          { color: "#84cc16", label: "75-84 (Good)" },
          { color: "#eab308", label: "65-74 (Fair)" },
          { color: "#ef4444", label: "<65 (Poor)" },
        ];
      case "yearPlanted":
        return [
          { color: "#22c55e", label: "0-1 years" },
          { color: "#84cc16", label: "2-3 years" },
          { color: "#eab308", label: "4-5 years" },
          { color: "#ef4444", label: "5+ years" },
        ];
      case "stage":
        return [
          { color: "#22c55e", label: "Vegetative" },
          { color: "#eab308", label: "Differentiation" },
          { color: "#ec4899", label: "Flowering" },
          { color: "#a855f7", label: "Fruiting" },
        ];
      case "yield":
        return [
          { color: "#a855f7", label: "18k+ kg/ha" },
          { color: "#22c55e", label: "16-18k kg/ha" },
          { color: "#eab308", label: "14-16k kg/ha" },
          { color: "#ef4444", label: "<14k kg/ha" },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Controls */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Label>Color by:</Label>
            <Select value={colorAttribute} onValueChange={(v: any) => setColorAttribute(v)}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="healthScore">Health Score</SelectItem>
                <SelectItem value="yearPlanted">Year Planted</SelectItem>
                <SelectItem value="stage">Growth Stage</SelectItem>
                <SelectItem value="yield">Yield Potential</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 w-[200px]">
            <Label>Opacity:</Label>
            <Slider
              value={opacity}
              onValueChange={setOpacity}
              min={0}
              max={100}
              step={10}
              className="flex-1"
            />
            <span className="text-sm text-muted-foreground w-10">{opacity[0]}%</span>
          </div>

          <div className="flex items-center gap-2">
            <Label>Location:</Label>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map(loc => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by Plot ID or Variety..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchQuery("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </Card>

      {/* SVG-Based Map */}
      <Card className="p-0 overflow-hidden relative bg-muted/20" style={{ height: "600px" }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg 
            viewBox="0 0 1000 800" 
            className="w-full h-full"
            style={{ transform: `scale(${zoom})` }}
          >
            {/* Grid background */}
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="1000" height="800" fill="url(#grid)" />
            
            {/* Location labels */}
            <text x="200" y="30" className="fill-muted-foreground text-xs font-semibold">Shivne A1</text>
            <text x="200" y="230" className="fill-muted-foreground text-xs font-semibold">Mulshi B2</text>
            <text x="200" y="480" className="fill-muted-foreground text-xs font-semibold">Shivne A2</text>
            
            {/* Plot polygons */}
            {filteredPlots.map((plot, index) => {
              const baseY = plot.locationName === "Shivne A1" ? 50 : 
                           plot.locationName === "Mulshi B2" ? 250 : 500;
              const x = 100 + (index % 2) * 250;
              const y = baseY + Math.floor(index / 2) * 150;
              const width = 200;
              const height = 120;
              
              return (
                <g 
                  key={plot.plotId}
                  onMouseEnter={() => setHoveredPlot(plot.plotId)}
                  onMouseLeave={() => setHoveredPlot(null)}
                  onClick={() => handlePlotClick(plot)}
                  className="cursor-pointer transition-all"
                  style={{ 
                    transform: hoveredPlot === plot.plotId ? 'scale(1.05)' : 'scale(1)',
                    transformOrigin: `${x + width/2}px ${y + height/2}px`,
                  }}
                >
                  {/* Plot rectangle */}
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    fill={getPlotColor(plot)}
                    fillOpacity={opacity[0] / 100}
                    stroke={getPlotColor(plot)}
                    strokeWidth={hoveredPlot === plot.plotId ? "3" : "2"}
                    rx="4"
                  />
                  
                  {/* Plot ID label */}
                  <text
                    x={x + width/2}
                    y={y + 25}
                    textAnchor="middle"
                    className="fill-white text-sm font-bold"
                    style={{ 
                      filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
                      pointerEvents: 'none'
                    }}
                  >
                    {plot.plotId}
                  </text>
                  
                  {/* Variety */}
                  <text
                    x={x + width/2}
                    y={y + 45}
                    textAnchor="middle"
                    className="fill-white text-xs"
                    style={{ 
                      filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
                      pointerEvents: 'none'
                    }}
                  >
                    {plot.variety.split(" - ")[1]}
                  </text>
                  
                  {/* Health Score */}
                  <text
                    x={x + width/2}
                    y={y + 70}
                    textAnchor="middle"
                    className="fill-white text-xs font-semibold"
                    style={{ 
                      filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
                      pointerEvents: 'none'
                    }}
                  >
                    Health: {plot.healthScore}
                  </text>
                  
                  {/* Plant count */}
                  <text
                    x={x + width/2}
                    y={y + 90}
                    textAnchor="middle"
                    className="fill-white text-xs"
                    style={{ 
                      filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
                      pointerEvents: 'none'
                    }}
                  >
                    {plot.plantCount.toLocaleString()} plants
                  </text>
                  
                  {/* Hover tooltip */}
                  {hoveredPlot === plot.plotId && (
                    <g>
                      <rect
                        x={x + width + 10}
                        y={y}
                        width="150"
                        height="80"
                        fill="hsl(var(--card))"
                        stroke="hsl(var(--border))"
                        strokeWidth="1"
                        rx="4"
                        style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                      />
                      <text x={x + width + 20} y={y + 20} className="fill-foreground text-xs font-semibold">
                        {plot.plotId}
                      </text>
                      <text x={x + width + 20} y={y + 38} className="fill-muted-foreground text-xs">
                        Area: {plot.area} ha
                      </text>
                      <text x={x + width + 20} y={y + 54} className="fill-muted-foreground text-xs">
                        Year: {plot.yearPlanted}
                      </text>
                      <text x={x + width + 20} y={y + 70} className="fill-primary text-xs">
                        Click for details →
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        
        {/* Zoom controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setZoom(Math.min(zoom + 0.2, 2))}
            className="bg-card"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setZoom(Math.max(zoom - 0.2, 0.5))}
            className="bg-card"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Legend */}
        <div className="absolute top-4 right-4 bg-card border border-border rounded-lg p-3 shadow-lg z-10 max-w-[200px]">
          <h4 className="text-xs font-semibold mb-2 flex items-center gap-1">
            <Layers className="h-3 w-3" />
            Legend - {colorAttribute === "healthScore" ? "Health Score" : 
                      colorAttribute === "yearPlanted" ? "Year Planted" :
                      colorAttribute === "stage" ? "Growth Stage" : "Yield Potential"}
          </h4>
          <div className="space-y-1 text-xs">
            {getLegendItems().map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Location Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {locationStats.map((stat) => (
          <Card key={stat.location} className="p-4 cursor-pointer hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {stat.location}
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Plots</p>
                    <p className="font-medium">{stat.totalPlots}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Plants</p>
                    <p className="font-medium">{stat.totalPlants.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Avg Year</p>
                    <p className="font-medium">{stat.avgYear}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Variety</p>
                    <p className="font-medium text-xs">{stat.dominantVariety}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Plot Detail Sheet */}
      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
          {selectedPlot && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {selectedPlot.plotId}
                </SheetTitle>
                <SheetDescription>
                  {selectedPlot.locationName} • {selectedPlot.variety}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  <Card className="p-3">
                    <p className="text-xs text-muted-foreground">Plant Count</p>
                    <p className="text-xl font-bold">{selectedPlot.plantCount.toLocaleString()}</p>
                  </Card>
                  <Card className="p-3">
                    <p className="text-xs text-muted-foreground">Year Planted</p>
                    <p className="text-xl font-bold">{selectedPlot.yearPlanted}</p>
                  </Card>
                  <Card className="p-3">
                    <p className="text-xs text-muted-foreground">Health Score</p>
                    <p className="text-xl font-bold">{selectedPlot.healthScore}</p>
                  </Card>
                  <Card className="p-3">
                    <p className="text-xs text-muted-foreground">Yield Potential</p>
                    <p className="text-xl font-bold">{selectedPlot.yieldPotential.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">kg/ha</p>
                  </Card>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium">Area</p>
                    <p className="text-sm text-muted-foreground">{selectedPlot.area} hectares</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Primary Stage</p>
                    <Badge>{selectedPlot.primaryStage}</Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Connected Valves</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedPlot.valveIds.map(id => (
                        <Badge key={id} variant="outline" className="text-xs">{id}</Badge>
                      ))}
                    </div>
                  </div>
                  {selectedPlot.tags.length > 0 && (
                    <div>
                      <p className="text-sm font-medium">Tags</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedPlot.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs capitalize">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium">Notes</p>
                    <p className="text-sm text-muted-foreground">{selectedPlot.notes}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Quick Links</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">Production</Button>
                    <Button variant="outline" size="sm">Fertigation</Button>
                    <Button variant="outline" size="sm">Inventory</Button>
                    <Button variant="outline" size="sm">Sales</Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};
