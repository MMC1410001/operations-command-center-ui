import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";
import { Camera, ImagePlus, Calendar, TrendingUp, AlertCircle, Users, Filter, Download, X, ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Mock photo data
const mockPhotos = [
  {
    id: "PHT-001",
    date: "2025-01-15",
    block: "Block A",
    plot: "Plot 1",
    plantId: "PLT-001",
    stage: "Vegetative",
    season: "2025-Summer",
    photoUrl: "/placeholder.svg",
    caption: "Healthy vegetative growth, strong stem development",
    photographer: "John Smith",
    healthScore: 92,
    notes: "Plant showing excellent vigor after recent fertigation",
    linkedReadingId: "EC-001",
    linkedFertigationId: "FERT-045",
    weatherSnapshot: { temp: 24, humidity: 65, rainfall: 0 },
    tags: ["training", "healthy"],
    version: 1,
    isCurrent: true
  },
  {
    id: "PHT-002",
    date: "2025-01-14",
    block: "Block A",
    plot: "Plot 1",
    plantId: "PLT-001",
    stage: "Vegetative",
    season: "2025-Summer",
    photoUrl: "/placeholder.svg",
    caption: "Post-pinch recovery",
    photographer: "Sarah Lee",
    healthScore: 88,
    notes: "Minor leaf discoloration noted on lower leaves",
    linkedReadingId: "EC-002",
    linkedFertigationId: "FERT-044",
    weatherSnapshot: { temp: 23, humidity: 70, rainfall: 5 },
    tags: ["training"],
    version: 1,
    isCurrent: true
  },
  {
    id: "PHT-003",
    date: "2025-01-10",
    block: "Block B",
    plot: "Plot 3",
    plantId: "PLT-015",
    stage: "Flowering",
    season: "2025-Summer",
    photoUrl: "/placeholder.svg",
    caption: "First flush flowering stage",
    photographer: "John Smith",
    healthScore: 95,
    notes: "Excellent flower development, uniform across block",
    linkedReadingId: "EC-010",
    linkedFertigationId: "FERT-048",
    weatherSnapshot: { temp: 22, humidity: 60, rainfall: 0 },
    tags: ["flowering", "healthy"],
    version: 1,
    isCurrent: true
  },
  {
    id: "PHT-004",
    date: "2025-01-08",
    block: "Block B",
    plot: "Plot 3",
    plantId: "PLT-015",
    stage: "Differentiation",
    season: "2025-Summer",
    photoUrl: "/placeholder.svg",
    caption: "Bud differentiation visible",
    photographer: "Sarah Lee",
    healthScore: 90,
    notes: "Transition to flowering stage progressing well",
    linkedReadingId: "EC-009",
    linkedFertigationId: "FERT-047",
    weatherSnapshot: { temp: 21, humidity: 62, rainfall: 2 },
    tags: ["differentiation"],
    version: 1,
    isCurrent: true
  },
  {
    id: "PHT-005",
    date: "2025-01-05",
    block: "Block C",
    plot: "Plot 5",
    plantId: "PLT-032",
    stage: "Fruiting",
    season: "2025-Summer",
    photoUrl: "/placeholder.svg",
    caption: "Early fruit set, good size development",
    photographer: "John Smith",
    healthScore: 93,
    notes: "Fruit sizing ahead of schedule",
    linkedReadingId: "EC-015",
    linkedFertigationId: "FERT-050",
    weatherSnapshot: { temp: 25, humidity: 58, rainfall: 0 },
    tags: ["fruiting", "harvest-ready"],
    version: 1,
    isCurrent: true
  },
  {
    id: "PHT-006",
    date: "2024-12-20",
    block: "Block A",
    plot: "Plot 1",
    plantId: "PLT-001",
    stage: "Vegetative",
    season: "2024-Summer",
    photoUrl: "/placeholder.svg",
    caption: "Last season - same plant",
    photographer: "Mike Johnson",
    healthScore: 85,
    notes: "Historical photo for comparison",
    linkedReadingId: "EC-100",
    linkedFertigationId: "FERT-020",
    weatherSnapshot: { temp: 26, humidity: 55, rainfall: 0 },
    tags: ["historical"],
    version: 1,
    isCurrent: true
  }
];

const stageColors = {
  "Vegetative": "bg-blue-500/20 text-blue-700 border-blue-500/30",
  "Differentiation": "bg-yellow-500/20 text-yellow-700 border-yellow-500/30",
  "Flowering": "bg-pink-500/20 text-pink-700 border-pink-500/30",
  "Fruiting": "bg-green-500/20 text-green-700 border-green-500/30",
  "Dormant": "bg-gray-500/20 text-gray-700 border-gray-500/30"
};

const getStageColor = (stage: string) => {
  return stageColors[stage as keyof typeof stageColors] || stageColors.Vegetative;
};

const getHealthScoreColor = (score: number) => {
  if (score >= 90) return "text-green-600";
  if (score >= 75) return "text-yellow-600";
  return "text-red-600";
};

export function PhotoLog() {
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [comparePhoto, setComparePhoto] = useState<any>(null);
  const [filterStage, setFilterStage] = useState<string>("all");
  const [filterBlock, setFilterBlock] = useState<string>("all");
  const [filterTag, setFilterTag] = useState<string>("all");
  const [filterSeason, setFilterSeason] = useState<string>("all");
  const [healthScoreRange, setHealthScoreRange] = useState<number[]>([0, 100]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadStage, setUploadStage] = useState<string>("");

  // Calculate KPIs
  const totalPhotos = mockPhotos.length;
  const latestPhotoDate = mockPhotos[0]?.date || "N/A";
  const avgHealthScore = Math.round(
    mockPhotos.reduce((sum, p) => sum + p.healthScore, 0) / mockPhotos.length
  );
  
  const stagesCovered = new Set(mockPhotos.map(p => p.stage));
  const stageCoverage = Math.round((stagesCovered.size / 5) * 100);
  
  const seasonsCaptured = new Set(mockPhotos.map(p => p.season)).size;

  // Group photos by stage for timeline
  const photosByStage = mockPhotos.reduce((acc, photo) => {
    if (!acc[photo.stage]) acc[photo.stage] = [];
    acc[photo.stage].push(photo);
    return acc;
  }, {} as Record<string, typeof mockPhotos>);

  // Filter photos
  const filteredPhotos = mockPhotos.filter(photo => {
    if (filterStage !== "all" && photo.stage !== filterStage) return false;
    if (filterBlock !== "all" && photo.block !== filterBlock) return false;
    if (filterTag !== "all" && !photo.tags.includes(filterTag)) return false;
    if (filterSeason !== "all" && photo.season !== filterSeason) return false;
    if (photo.healthScore < healthScoreRange[0] || photo.healthScore > healthScoreRange[1]) return false;
    if (searchQuery && !photo.caption.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !photo.notes.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Check for photo gaps
  const daysWithoutPhoto = 3; // Example calculation
  const hasPhotoGap = daysWithoutPhoto > 7;

  // Photo frequency heatmap data
  const photoFrequency = mockPhotos.reduce((acc, photo) => {
    const date = photo.date;
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const allTags = Array.from(new Set(mockPhotos.flatMap(p => p.tags)));
  const allBlocks = Array.from(new Set(mockPhotos.map(p => p.block)));
  const allSeasons = Array.from(new Set(mockPhotos.map(p => p.season)));

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <ImageIcon className="h-4 w-4" />
            Total Photos
          </div>
          <div className="text-2xl font-bold">{totalPhotos}</div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Calendar className="h-4 w-4" />
            Latest Photo
          </div>
          <div className="text-2xl font-bold">{latestPhotoDate}</div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <TrendingUp className="h-4 w-4" />
            Avg Health Score
          </div>
          <div className={`text-2xl font-bold ${getHealthScoreColor(avgHealthScore)}`}>
            {avgHealthScore}
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Camera className="h-4 w-4" />
            Stage Coverage
          </div>
          <div className="text-2xl font-bold">{stageCoverage}%</div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Users className="h-4 w-4" />
            Seasons Captured
          </div>
          <div className="text-2xl font-bold">{seasonsCaptured}</div>
        </Card>
      </div>

      {/* Alert for photo gaps */}
      {hasPhotoGap && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No photos logged for {daysWithoutPhoto} days in active stage. Consider adding recent photos.
          </AlertDescription>
        </Alert>
      )}

      {/* Timeline View */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Photo Timeline by Stage</h3>
          <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
            <DialogTrigger asChild>
              <Button size="sm">
                <ImagePlus className="h-4 w-4 mr-2" />
                Add Photo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload New Photo</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Stage</label>
                    <Select value={uploadStage} onValueChange={setUploadStage}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select stage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Vegetative">Vegetative</SelectItem>
                        <SelectItem value="Differentiation">Differentiation</SelectItem>
                        <SelectItem value="Flowering">Flowering</SelectItem>
                        <SelectItem value="Fruiting">Fruiting</SelectItem>
                        <SelectItem value="Dormant">Dormant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Block</label>
                    <Input placeholder="Block A" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Photo Upload</label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors">
                    <Camera className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Caption</label>
                  <Input placeholder="Brief description of the photo" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Notes</label>
                  <Textarea placeholder="Detailed observations..." rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Health Score (0-100)</label>
                    <Input type="number" placeholder="85" min="0" max="100" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tags</label>
                    <Input placeholder="healthy, training" />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowUploadDialog(false)}>Cancel</Button>
                  <Button>Upload Photo</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stage Timeline with Photos */}
        <div className="space-y-4">
          {["Vegetative", "Differentiation", "Flowering", "Fruiting", "Dormant"].map(stage => (
            <div key={stage} className="relative">
              <div className="flex items-center gap-4 mb-2">
                <Badge className={getStageColor(stage)}>{stage}</Badge>
                <span className="text-sm text-muted-foreground">
                  {photosByStage[stage]?.length || 0} photos
                </span>
              </div>
              
              <div className="flex gap-2 overflow-x-auto pb-2">
                {photosByStage[stage]?.slice(0, 10).map(photo => (
                  <div
                    key={photo.id}
                    onClick={() => setSelectedPhoto(photo)}
                    className="relative group cursor-pointer flex-shrink-0"
                  >
                    <div className={`w-24 h-24 rounded-lg border-2 ${getStageColor(stage)} overflow-hidden`}>
                      <img 
                        src={photo.photoUrl} 
                        alt={photo.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex flex-col items-center justify-center text-white text-xs p-2">
                      <p className="font-medium">{photo.date}</p>
                      <p className={getHealthScoreColor(photo.healthScore)}>Score: {photo.healthScore}</p>
                    </div>
                  </div>
                ))}
                {(!photosByStage[stage] || photosByStage[stage].length === 0) && (
                  <div className="w-24 h-24 rounded-lg border-2 border-dashed border-muted flex items-center justify-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setUploadStage(stage);
                        setShowUploadDialog(true);
                      }}
                    >
                      <ImagePlus className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-4 w-4" />
          <h3 className="font-semibold">Filters</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <Select value={filterStage} onValueChange={setFilterStage}>
            <SelectTrigger>
              <SelectValue placeholder="All Stages" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              <SelectItem value="Vegetative">Vegetative</SelectItem>
              <SelectItem value="Differentiation">Differentiation</SelectItem>
              <SelectItem value="Flowering">Flowering</SelectItem>
              <SelectItem value="Fruiting">Fruiting</SelectItem>
              <SelectItem value="Dormant">Dormant</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterBlock} onValueChange={setFilterBlock}>
            <SelectTrigger>
              <SelectValue placeholder="All Blocks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Blocks</SelectItem>
              {allBlocks.map(block => (
                <SelectItem key={block} value={block}>{block}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterTag} onValueChange={setFilterTag}>
            <SelectTrigger>
              <SelectValue placeholder="All Tags" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tags</SelectItem>
              {allTags.map(tag => (
                <SelectItem key={tag} value={tag}>{tag}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterSeason} onValueChange={setFilterSeason}>
            <SelectTrigger>
              <SelectValue placeholder="All Seasons" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Seasons</SelectItem>
              {allSeasons.map(season => (
                <SelectItem key={season} value={season}>{season}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <Button variant="outline" onClick={() => {
            setFilterStage("all");
            setFilterBlock("all");
            setFilterTag("all");
            setFilterSeason("all");
            setHealthScoreRange([0, 100]);
            setSearchQuery("");
          }}>
            Clear
          </Button>
        </div>
        
        <div className="mt-4">
          <label className="text-sm font-medium mb-2 block">
            Health Score Range: {healthScoreRange[0]} - {healthScoreRange[1]}
          </label>
          <Slider
            value={healthScoreRange}
            onValueChange={setHealthScoreRange}
            min={0}
            max={100}
            step={5}
            className="w-full"
          />
        </div>
      </Card>

      {/* Photo Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Photo Log ({filteredPhotos.length})</h3>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Preview</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Block/Plot</TableHead>
                <TableHead>Plant ID</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Health Score</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Photographer</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPhotos.map(photo => (
                <TableRow key={photo.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <img 
                      src={photo.photoUrl} 
                      alt={photo.caption}
                      className="w-12 h-12 rounded object-cover"
                      onClick={() => setSelectedPhoto(photo)}
                    />
                  </TableCell>
                  <TableCell>{photo.date}</TableCell>
                  <TableCell>{photo.block} / {photo.plot}</TableCell>
                  <TableCell>{photo.plantId}</TableCell>
                  <TableCell>
                    <Badge className={getStageColor(photo.stage)} variant="outline">
                      {photo.stage}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-semibold ${getHealthScoreColor(photo.healthScore)}`}>
                      {photo.healthScore}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {photo.tags.slice(0, 2).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{photo.photographer}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setSelectedPhoto(photo)}
                    >
                      <Maximize2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Photo Viewer Dialog */}
      {selectedPhoto && (
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Photo Details - {selectedPhoto.plantId}</DialogTitle>
            </DialogHeader>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Photo Display */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={selectedPhoto.photoUrl} 
                    alt={selectedPhoto.caption}
                    className="w-full rounded-lg border"
                  />
                  {compareMode && comparePhoto && (
                    <div className="absolute inset-0 flex">
                      <div className="w-1/2 overflow-hidden">
                        <img 
                          src={selectedPhoto.photoUrl} 
                          alt="Current"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="w-1/2 overflow-hidden border-l-2 border-primary">
                        <img 
                          src={comparePhoto.photoUrl} 
                          alt="Compare"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setCompareMode(!compareMode)}
                  >
                    Compare Seasons
                  </Button>
                  {compareMode && (
                    <Select onValueChange={(value) => setComparePhoto(mockPhotos.find(p => p.id === value))}>
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Select photo to compare" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockPhotos
                          .filter(p => p.plantId === selectedPhoto.plantId && p.id !== selectedPhoto.id)
                          .map(photo => (
                            <SelectItem key={photo.id} value={photo.id}>
                              {photo.season} - {photo.date}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>

              {/* Metadata */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{selectedPhoto.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Stage:</span>
                      <Badge className={getStageColor(selectedPhoto.stage)}>
                        {selectedPhoto.stage}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Season:</span>
                      <span className="font-medium">{selectedPhoto.season}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Health Score:</span>
                      <span className={`font-semibold ${getHealthScoreColor(selectedPhoto.healthScore)}`}>
                        {selectedPhoto.healthScore}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Block / Plot:</span>
                      <span className="font-medium">{selectedPhoto.block} / {selectedPhoto.plot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Photographer:</span>
                      <span className="font-medium">{selectedPhoto.photographer}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Caption</h4>
                  <p className="text-sm">{selectedPhoto.caption}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Notes</h4>
                  <p className="text-sm text-muted-foreground">{selectedPhoto.notes}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPhoto.tags.map((tag: string) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Linked Events</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 bg-muted rounded">
                      <span className="text-muted-foreground">EC/pH Reading:</span>
                      <Badge variant="outline">{selectedPhoto.linkedReadingId}</Badge>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-muted rounded">
                      <span className="text-muted-foreground">Fertigation:</span>
                      <Badge variant="outline">{selectedPhoto.linkedFertigationId}</Badge>
                    </div>
                  </div>
                </div>

                {selectedPhoto.weatherSnapshot && (
                  <div>
                    <h4 className="font-semibold mb-2">Weather Context</h4>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="p-2 bg-muted rounded text-center">
                        <div className="text-muted-foreground text-xs">Temp</div>
                        <div className="font-semibold">{selectedPhoto.weatherSnapshot.temp}°C</div>
                      </div>
                      <div className="p-2 bg-muted rounded text-center">
                        <div className="text-muted-foreground text-xs">Humidity</div>
                        <div className="font-semibold">{selectedPhoto.weatherSnapshot.humidity}%</div>
                      </div>
                      <div className="p-2 bg-muted rounded text-center">
                        <div className="text-muted-foreground text-xs">Rainfall</div>
                        <div className="font-semibold">{selectedPhoto.weatherSnapshot.rainfall}mm</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
