import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { MetricsCard } from "./MetricsCard";
import { Sprout, Droplets, Bug, AlertTriangle, TrendingUp, Activity, FileText, Leaf, Wrench, Users, CloudRain, CircleDot, Plus, X, Gauge, Circle, Camera } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine, Area, ComposedChart } from "recharts";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { PhotoLog } from "./PhotoLog";

// Mock data for plant tracking
const plantData = [
  {
    plantId: "BB-SH-001",
    block: "Shivne A1",
    crop: "Blueberry",
    datePlanted: "2024-08-15",
    stage: "Fruiting",
    stageStartDate: "2024-10-20",
    pinched: "Y",
    pinches: 2,
    stemHeight: 45,
    stemThickness: 8.5,
    shoots: 6,
    budFormationDate: "2024-10-05",
    buds: 24,
    floweringPercent: 85,
    fruitSetPercent: 72,
  },
  {
    plantId: "BB-SH-002",
    block: "Shivne A1",
    crop: "Blueberry",
    datePlanted: "2024-08-15",
    stage: "Flowering",
    stageStartDate: "2024-10-12",
    pinched: "Y",
    pinches: 2,
    stemHeight: 42,
    stemThickness: 8.2,
    shoots: 5,
    budFormationDate: "2024-10-05",
    buds: 22,
    floweringPercent: 68,
    fruitSetPercent: 0,
  },
  {
    plantId: "RB-MU-001",
    block: "Mulshi B2",
    crop: "Raspberry",
    datePlanted: "2024-09-01",
    stage: "Differentiation",
    stageStartDate: "2024-10-25",
    pinched: "Y",
    pinches: 1,
    stemHeight: 38,
    stemThickness: 7.8,
    shoots: 4,
  },
  {
    plantId: "RB-MU-002",
    block: "Mulshi B2",
    crop: "Raspberry",
    datePlanted: "2024-09-01",
    stage: "Vegetative",
    stageStartDate: "2024-09-15",
    pinched: "N",
    pinches: 0,
    stemHeight: 32,
    stemThickness: 6.5,
    shoots: 3,
  },
];

// Mock fertigation data
const fertigationData = [
  {
    date: "2024-10-30",
    formula: "NPK 20-20-20 + Micronutrients",
    volume: 1500,
    ec: 1.8,
    ph: 6.2,
    operator: "Ramesh K",
    notes: "Morning application, clear weather",
  },
  {
    date: "2024-10-29",
    formula: "NPK 20-20-20 + Micronutrients",
    volume: 1500,
    ec: 1.7,
    ph: 6.3,
    operator: "Ramesh K",
    notes: "Standard application",
  },
  {
    date: "2024-10-28",
    formula: "High K Bloom Booster",
    volume: 1200,
    ec: 2.1,
    ph: 6.1,
    operator: "Suresh P",
    notes: "Bloom phase boost",
  },
  {
    date: "2024-10-27",
    formula: "NPK 20-20-20 + Micronutrients",
    volume: 1500,
    ec: 1.8,
    ph: 6.2,
    operator: "Ramesh K",
    notes: "Standard application",
  },
];

// Mock pollination data
const pollinationData = [
  {
    date: "2024-10-28",
    hives: 8,
    block: "Shivne A1",
    hectares: 2.5,
    notes: "Strong bee activity, good weather",
  },
  {
    date: "2024-10-25",
    hives: 6,
    block: "Mulshi B2",
    hectares: 1.8,
    notes: "Hives placed, bloom starting",
  },
  {
    date: "2024-10-20",
    hives: 8,
    block: "Shivne A1",
    hectares: 2.5,
    notes: "Hive maintenance completed",
  },
];

// Growth metrics over time
const growthTrendData = [
  { week: "Week 1", height: 28, thickness: 5.2, shoots: 2 },
  { week: "Week 2", height: 32, thickness: 6.1, shoots: 3 },
  { week: "Week 3", height: 35, thickness: 6.8, shoots: 3 },
  { week: "Week 4", height: 38, thickness: 7.2, shoots: 4 },
  { week: "Week 5", height: 42, thickness: 7.9, shoots: 5 },
  { week: "Week 6", height: 45, thickness: 8.5, shoots: 6 },
];

// Stage distribution data
const stageDistributionData = [
  { stage: "Vegetative", count: 1 },
  { stage: "Differentiation", count: 1 },
  { stage: "Flowering", count: 1 },
  { stage: "Fruiting", count: 1 },
];

// EC/pH Target Configuration
const ecPhTargets = {
  targetEC: 1.8,
  targetPH: 6.2,
  toleranceEC: 0.3,
  tolerancePH: 0.3,
  consecutiveThreshold: 3, // Alert if consecutive deviations >= 3 days
};

// Mock EC/pH readings data
const ecPhReadings = [
  {
    date: "2024-10-30",
    time: "08:30",
    location: "Shivne A1",
    ec: 1.8,
    ph: 6.2,
    operator: "Ramesh K",
    source: "Manual probe",
    status: "InRange",
    consecutiveDeviationDays: 0,
    correctiveAction: null,
  },
  {
    date: "2024-10-29",
    time: "09:15",
    location: "Shivne A1",
    ec: 2.3,
    ph: 6.0,
    operator: "Suresh P",
    source: "Manual probe",
    status: "OutOfRange",
    consecutiveDeviationDays: 2,
    correctiveAction: "Adjusted nutrient concentration, flushed system",
  },
  {
    date: "2024-10-28",
    time: "08:45",
    location: "Shivne A1",
    ec: 2.2,
    ph: 5.9,
    operator: "Ramesh K",
    source: "Manual probe",
    status: "OutOfRange",
    consecutiveDeviationDays: 1,
    correctiveAction: "Monitoring closely, scheduled re-check",
  },
  {
    date: "2024-10-27",
    time: "09:00",
    location: "Mulshi B2",
    ec: 1.7,
    ph: 6.3,
    operator: "Suresh P",
    source: "Manual probe",
    status: "InRange",
    consecutiveDeviationDays: 0,
    correctiveAction: null,
  },
  {
    date: "2024-10-26",
    time: "08:30",
    location: "Mulshi B2",
    ec: 1.5,
    ph: 6.5,
    operator: "Ramesh K",
    source: "Manual probe",
    status: "Marginal",
    consecutiveDeviationDays: 0,
    correctiveAction: null,
  },
  {
    date: "2024-10-25",
    time: "09:30",
    location: "Shivne A1",
    ec: 1.9,
    ph: 6.1,
    operator: "Suresh P",
    source: "Manual probe",
    status: "InRange",
    consecutiveDeviationDays: 0,
    correctiveAction: null,
  },
  {
    date: "2024-10-24",
    time: "08:45",
    location: "Shivne A1",
    ec: 1.8,
    ph: 6.3,
    operator: "Ramesh K",
    source: "Manual probe",
    status: "InRange",
    consecutiveDeviationDays: 0,
    correctiveAction: null,
  },
];

// EC/pH timeline data for chart (last 7 days)
const ecPhTimelineData = [
  { date: "Oct 24", ec: 1.8, ph: 6.3, targetEC: 1.8, targetPH: 6.2, fertigationEvent: false },
  { date: "Oct 25", ec: 1.9, ph: 6.1, targetEC: 1.8, targetPH: 6.2, fertigationEvent: false },
  { date: "Oct 26", ec: 1.5, ph: 6.5, targetEC: 1.8, targetPH: 6.2, fertigationEvent: false },
  { date: "Oct 27", ec: 1.7, ph: 6.3, targetEC: 1.8, targetPH: 6.2, fertigationEvent: true },
  { date: "Oct 28", ec: 2.2, ph: 5.9, targetEC: 1.8, targetPH: 6.2, fertigationEvent: true },
  { date: "Oct 29", ec: 2.3, ph: 6.0, targetEC: 1.8, targetPH: 6.2, fertigationEvent: false },
  { date: "Oct 30", ec: 1.8, ph: 6.2, targetEC: 1.8, targetPH: 6.2, fertigationEvent: true },
];

// Farm Issues mock data
const farmIssuesData = [
  {
    id: "ISS-001",
    date: "2024-10-30",
    time: "14:30",
    block: "Shivne A1",
    issueType: "Pest",
    description: "Aphid infestation observed on 15% of plants in rows 3-5",
    severity: "High",
    affectedArea: "0.8 ha",
    actionTaken: "Applied organic neem oil spray, scheduled follow-up inspection",
    responsiblePerson: "Ramesh K",
    resolutionDate: null,
    status: "In Progress",
    stage: "Fruiting",
    daysOpen: 1,
  },
  {
    id: "ISS-002",
    date: "2024-10-28",
    time: "09:15",
    block: "Mulshi B2",
    issueType: "Irrigation",
    description: "Drip line leak detected in section B2-3, causing water pooling",
    severity: "Medium",
    affectedArea: "0.3 ha",
    actionTaken: "Replaced damaged drip line section, verified flow rate",
    responsiblePerson: "Suresh P",
    resolutionDate: "2024-10-28",
    status: "Closed",
    stage: "Vegetative",
    daysOpen: 0,
  },
  {
    id: "ISS-003",
    date: "2024-10-27",
    time: "16:45",
    block: "Shivne A1",
    issueType: "Disease",
    description: "Potential powdery mildew spotted on lower leaves of 8 plants",
    severity: "Medium",
    affectedArea: "0.1 ha",
    actionTaken: "Removed affected leaves, applied sulfur-based fungicide",
    responsiblePerson: "Ramesh K",
    resolutionDate: "2024-10-29",
    status: "Closed",
    stage: "Fruiting",
    daysOpen: 0,
  },
  {
    id: "ISS-004",
    date: "2024-10-26",
    time: "11:20",
    block: "Mulshi B2",
    issueType: "Weather",
    description: "Unexpected frost warning for next 48 hours, risk to young shoots",
    severity: "High",
    affectedArea: "2.5 ha",
    actionTaken: "Installed frost protection covers, monitoring temperature hourly",
    responsiblePerson: "Suresh P",
    resolutionDate: null,
    status: "In Progress",
    stage: "Differentiation",
    daysOpen: 5,
  },
  {
    id: "ISS-005",
    date: "2024-10-25",
    time: "08:30",
    block: "Shivne A1",
    issueType: "Machinery",
    description: "Fertigation pump pressure fluctuating, inconsistent flow",
    severity: "Low",
    affectedArea: "3.0 ha",
    actionTaken: "Cleaned pump filter, replaced worn seals, tested system",
    responsiblePerson: "Technician - Anil M",
    resolutionDate: "2024-10-25",
    status: "Closed",
    stage: "Fruiting",
    daysOpen: 0,
  },
  {
    id: "ISS-006",
    date: "2024-10-24",
    time: "13:00",
    block: "Mulshi B2",
    issueType: "Labour",
    description: "Shortage of workers for scheduled pinching operation",
    severity: "Medium",
    affectedArea: "1.2 ha",
    actionTaken: "Rescheduled operation, arranged additional staff from agency",
    responsiblePerson: "Farm Manager",
    resolutionDate: "2024-10-26",
    status: "Closed",
    stage: "Vegetative",
    daysOpen: 0,
  },
  {
    id: "ISS-007",
    date: "2024-10-22",
    time: "10:15",
    block: "Shivne A1",
    issueType: "Other",
    description: "Bird damage to ripening berries, netting compromised",
    severity: "Low",
    affectedArea: "0.5 ha",
    actionTaken: "Repaired netting, installed additional bird deterrents",
    responsiblePerson: "Ramesh K",
    resolutionDate: "2024-10-23",
    status: "Closed",
    stage: "Fruiting",
    daysOpen: 0,
  },
];

// Valve Tracking mock data
const valvesData = [
  {
    valveId: "V-SH-M01",
    location: "Shivne A1",
    farm: "Shivne",
    zoneName: "Main Line A",
    valveType: "Main",
    diameter: 50,
    flowRate: 450,
    installationDate: "2023-05-10",
    lastServiceDate: "2024-09-15",
    status: "Open",
    operator: "Ramesh K",
    notes: "Primary supply for Shivne A1 block",
    // Plant state fields
    primaryPlantStage: "Fruiting",
    stageStartDate: "2024-10-20",
    daysInStage: 11,
    avgStemHeight: 43.5,
    avgStemThickness: 8.35,
    avgShoots: 5.5,
    pinches: 2,
    plantsFloweringPercent: 76.5,
    budFormationPercent: 95,
    fruitSetPercent: 72,
    avgBrix: 12.8,
    defectPercent: 3,
    canopyCoverPercent: 85,
    healthScore: 88,
    yieldPotentialKgHa: 18500,
    irrigationAdequacyPercent: 92,
    daysSinceLastPinch: 8,
  },
  {
    valveId: "V-SH-F01",
    location: "Shivne A1",
    farm: "Shivne",
    zoneName: "Fertigation Line 1",
    valveType: "Fertigation",
    diameter: 32,
    flowRate: 180,
    installationDate: "2023-05-12",
    lastServiceDate: "2024-10-20",
    status: "Open",
    operator: "Ramesh K",
    notes: "Nutrient injection line for rows 1-10",
    primaryPlantStage: "Fruiting",
    stageStartDate: "2024-10-20",
    daysInStage: 11,
    avgStemHeight: 43.5,
    avgStemThickness: 8.35,
    avgShoots: 5.5,
    pinches: 2,
    plantsFloweringPercent: 76.5,
    budFormationPercent: 95,
    fruitSetPercent: 72,
    avgBrix: 12.8,
    defectPercent: 3,
    canopyCoverPercent: 85,
    healthScore: 88,
    yieldPotentialKgHa: 18500,
    irrigationAdequacyPercent: 92,
    daysSinceLastPinch: 8,
  },
  {
    valveId: "V-SH-D01",
    location: "Shivne A1",
    farm: "Shivne",
    zoneName: "Drip Zone 1A",
    valveType: "Drip",
    diameter: 25,
    flowRate: 85,
    installationDate: "2023-05-15",
    lastServiceDate: "2024-08-10",
    status: "Closed",
    operator: "Suresh P",
    notes: "Scheduled closure for row rotation",
    primaryPlantStage: "Fruiting",
    stageStartDate: "2024-10-20",
    daysInStage: 11,
    avgStemHeight: 43.5,
    avgStemThickness: 8.35,
    avgShoots: 5.5,
    pinches: 2,
    plantsFloweringPercent: 76.5,
    budFormationPercent: 95,
    fruitSetPercent: 72,
    avgBrix: 12.8,
    defectPercent: 3,
    canopyCoverPercent: 85,
    healthScore: 88,
    yieldPotentialKgHa: 18500,
    irrigationAdequacyPercent: 92,
    daysSinceLastPinch: 8,
  },
  {
    valveId: "V-MU-M01",
    location: "Mulshi B2",
    farm: "Mulshi",
    zoneName: "Main Line B",
    valveType: "Main",
    diameter: 50,
    flowRate: 420,
    installationDate: "2023-06-01",
    lastServiceDate: "2024-07-05",
    status: "Under Maintenance",
    operator: "Technician - Anil M",
    notes: "Pressure regulator replacement scheduled",
    primaryPlantStage: "Differentiation",
    stageStartDate: "2024-10-25",
    daysInStage: 6,
    avgStemHeight: 35,
    avgStemThickness: 7.15,
    avgShoots: 3.5,
    pinches: 1,
    plantsFloweringPercent: 0,
    budFormationPercent: 42,
    fruitSetPercent: 0,
    avgBrix: 0,
    defectPercent: 2,
    canopyCoverPercent: 65,
    healthScore: 82,
    yieldPotentialKgHa: 15200,
    irrigationAdequacyPercent: 78,
    daysSinceLastPinch: 15,
  },
  {
    valveId: "V-MU-F01",
    location: "Mulshi B2",
    farm: "Mulshi",
    zoneName: "Fertigation Line 2",
    valveType: "Fertigation",
    diameter: 32,
    flowRate: 165,
    installationDate: "2023-06-03",
    lastServiceDate: "2024-10-25",
    status: "Open",
    operator: "Suresh P",
    notes: "EC/pH monitoring active",
    primaryPlantStage: "Differentiation",
    stageStartDate: "2024-10-25",
    daysInStage: 6,
    avgStemHeight: 35,
    avgStemThickness: 7.15,
    avgShoots: 3.5,
    pinches: 1,
    plantsFloweringPercent: 0,
    budFormationPercent: 42,
    fruitSetPercent: 0,
    avgBrix: 0,
    defectPercent: 2,
    canopyCoverPercent: 65,
    healthScore: 82,
    yieldPotentialKgHa: 15200,
    irrigationAdequacyPercent: 78,
    daysSinceLastPinch: 15,
  },
  {
    valveId: "V-MU-FL01",
    location: "Mulshi B2",
    farm: "Mulshi",
    zoneName: "Flush Line B2",
    valveType: "Flush",
    diameter: 40,
    flowRate: 320,
    installationDate: "2023-06-05",
    lastServiceDate: "2024-09-20",
    status: "Closed",
    operator: "Ramesh K",
    notes: "Weekly flush cycle completed",
    primaryPlantStage: "Differentiation",
    stageStartDate: "2024-10-25",
    daysInStage: 6,
    avgStemHeight: 35,
    avgStemThickness: 7.15,
    avgShoots: 3.5,
    pinches: 1,
    plantsFloweringPercent: 0,
    budFormationPercent: 42,
    fruitSetPercent: 0,
    avgBrix: 0,
    defectPercent: 2,
    canopyCoverPercent: 65,
    healthScore: 82,
    yieldPotentialKgHa: 15200,
    irrigationAdequacyPercent: 78,
    daysSinceLastPinch: 15,
  },
  {
    valveId: "V-SH-D02",
    location: "Shivne A1",
    farm: "Shivne",
    zoneName: "Drip Zone 1B",
    valveType: "Drip",
    diameter: 25,
    flowRate: 90,
    installationDate: "2023-05-15",
    lastServiceDate: "2024-08-10",
    status: "Open",
    operator: "Ramesh K",
    notes: "Active irrigation zone",
    primaryPlantStage: "Fruiting",
    stageStartDate: "2024-10-20",
    daysInStage: 11,
    avgStemHeight: 43.5,
    avgStemThickness: 8.35,
    avgShoots: 5.5,
    pinches: 2,
    plantsFloweringPercent: 76.5,
    budFormationPercent: 95,
    fruitSetPercent: 72,
    avgBrix: 12.8,
    defectPercent: 3,
    canopyCoverPercent: 85,
    healthScore: 88,
    yieldPotentialKgHa: 18500,
    irrigationAdequacyPercent: 92,
    daysSinceLastPinch: 8,
  },
];

const valveActionLog = [
  {
    date: "2024-10-30",
    time: "08:15",
    valveId: "V-SH-F01",
    action: "Open",
    pressure: 2.8,
    flow: 182,
    ec: 1.8,
    ph: 6.2,
    operator: "Ramesh K",
    remarks: "Morning fertigation cycle started",
  },
  {
    date: "2024-10-30",
    time: "12:30",
    valveId: "V-SH-F01",
    action: "Close",
    pressure: 2.7,
    flow: 180,
    ec: 1.8,
    ph: 6.2,
    operator: "Ramesh K",
    remarks: "Cycle completed, EC/pH stable",
  },
  {
    date: "2024-10-29",
    time: "07:45",
    valveId: "V-MU-F01",
    action: "Open",
    pressure: 2.5,
    flow: 168,
    ec: 1.7,
    ph: 6.3,
    operator: "Suresh P",
    remarks: "Standard fertigation application",
  },
  {
    date: "2024-10-29",
    time: "14:00",
    valveId: "V-MU-M01",
    action: "Maintenance",
    pressure: 0,
    flow: 0,
    ec: null,
    ph: null,
    operator: "Technician - Anil M",
    remarks: "Pressure regulator inspection, valve isolated",
  },
  {
    date: "2024-10-28",
    time: "16:00",
    valveId: "V-SH-D01",
    action: "Close",
    pressure: 1.8,
    flow: 0,
    ec: null,
    ph: null,
    operator: "Suresh P",
    remarks: "End of irrigation cycle for zone 1A",
  },
  {
    date: "2024-10-28",
    time: "09:30",
    valveId: "V-MU-FL01",
    action: "Open",
    pressure: 3.2,
    flow: 325,
    ec: null,
    ph: null,
    operator: "Ramesh K",
    remarks: "Weekly flush line operation",
  },
  {
    date: "2024-10-28",
    time: "10:00",
    valveId: "V-MU-FL01",
    action: "Close",
    pressure: 3.1,
    flow: 318,
    ec: null,
    ph: null,
    operator: "Ramesh K",
    remarks: "Flush cycle completed",
  },
  {
    date: "2024-10-27",
    time: "08:00",
    valveId: "V-SH-D02",
    action: "Open",
    pressure: 2.0,
    flow: 92,
    ec: null,
    ph: null,
    operator: "Ramesh K",
    remarks: "Zone 1B irrigation started",
  },
  {
    date: "2024-10-26",
    time: "15:20",
    valveId: "V-SH-M01",
    action: "Inspection",
    pressure: 3.0,
    flow: 452,
    ec: null,
    ph: null,
    operator: "Technician - Anil M",
    remarks: "Routine inspection, all parameters normal",
  },
];

export const ProductionTimeline = () => {
  const [isIssuesExpanded, setIsIssuesExpanded] = useState(true);
  const [issueFilter, setIssueFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const [isValvesExpanded, setIsValvesExpanded] = useState(true);
  const [valveTab, setValveTab] = useState("farm");
  const [valveFarmFilter, setValveFarmFilter] = useState("all");
  const [valveStatusFilter, setValveStatusFilter] = useState("all");
  const [valveZoneFilter, setValveZoneFilter] = useState("all");
  // Calculate KPIs
  const avgStemHeight = (plantData.reduce((sum, p) => sum + p.stemHeight, 0) / plantData.length).toFixed(1);
  const avgStemThickness = (plantData.reduce((sum, p) => sum + p.stemThickness, 0) / plantData.length).toFixed(1);
  const avgShoots = (plantData.reduce((sum, p) => sum + p.shoots, 0) / plantData.length).toFixed(1);
  
  const floweringPlants = plantData.filter(p => p.stage === "Flowering" || p.stage === "Fruiting");
  const avgFruitSet = floweringPlants.length > 0 
    ? (floweringPlants.reduce((sum, p) => sum + (p.fruitSetPercent || 0), 0) / floweringPlants.length).toFixed(1)
    : "0";
  
  const totalHectares = pollinationData.reduce((sum, p) => sum + p.hectares, 0);
  const totalHives = pollinationData.reduce((sum, p) => sum + p.hives, 0);
  const hivesPerHa = totalHectares > 0 ? (totalHives / totalHectares).toFixed(1) : "0";

  // Check for alerts
  const lastFertigationDate = new Date(fertigationData[0].date);
  const daysSinceLastFertigation = Math.floor((new Date().getTime() - lastFertigationDate.getTime()) / (1000 * 60 * 60 * 24));
  const fertigationAlert = daysSinceLastFertigation > 2;

  const floweringPlantsNeedingBees = plantData.filter(p => 
    (p.stage === "Flowering" || p.stage === "Fruiting") && 
    !pollinationData.some(pol => pol.block === p.block)
  );
  const pollinationAlert = floweringPlantsNeedingBees.length > 0;

  // Calculate EC/pH KPIs
  const latestReading = ecPhReadings[0];
  const currentEC = latestReading.ec;
  const currentPH = latestReading.ph;
  const maxConsecutiveDeviationDays = Math.max(...ecPhReadings.map(r => r.consecutiveDeviationDays));
  
  const outOfRangeReadings = ecPhReadings.filter(r => r.status === "OutOfRange");
  const totalReadings = ecPhReadings.length;
  const inRangePercent = ((totalReadings - outOfRangeReadings.length) / totalReadings * 100).toFixed(1);

  // Calculate EC and pH deviation days separately
  const ecDeviationDays = ecPhReadings.filter(r => 
    Math.abs(r.ec - ecPhTargets.targetEC) > ecPhTargets.toleranceEC
  ).length;
  const phDeviationDays = ecPhReadings.filter(r => 
    Math.abs(r.ph - ecPhTargets.targetPH) > ecPhTargets.tolerancePH
  ).length;

  // Check for active alerts
  const hasActiveECPHAlert = maxConsecutiveDeviationDays >= ecPhTargets.consecutiveThreshold;
  const activeAlerts = ecPhReadings.filter(r => r.consecutiveDeviationDays >= ecPhTargets.consecutiveThreshold);

  // Farm Issues KPIs
  const activeIssues = farmIssuesData.filter(i => i.status !== "Closed").length;
  const totalIssues = farmIssuesData.length;
  const closedIssues = farmIssuesData.filter(i => i.status === "Closed").length;
  const closedPercent = ((closedIssues / totalIssues) * 100).toFixed(0);
  const highSeverityCount = farmIssuesData.filter(i => i.severity === "High" && i.status !== "Closed").length;
  const resolvedIssues = farmIssuesData.filter(i => i.resolutionDate);
  const avgResolutionDays = resolvedIssues.length > 0
    ? (resolvedIssues.reduce((sum, i) => {
        const opened = new Date(i.date);
        const closed = new Date(i.resolutionDate!);
        return sum + Math.floor((closed.getTime() - opened.getTime()) / (1000 * 60 * 60 * 24));
      }, 0) / resolvedIssues.length).toFixed(1)
    : "0";
  
  // Check for critical issues (unresolved >3 days or high severity)
  const criticalIssues = farmIssuesData.filter(i => 
    i.status !== "Closed" && (i.daysOpen > 3 || i.severity === "High")
  );
  
  // Filter issues
  const filteredIssues = farmIssuesData.filter(issue => {
    const blockMatch = issueFilter === "all" || issue.block === issueFilter;
    const severityMatch = severityFilter === "all" || issue.severity === severityFilter;
    const statusMatch = statusFilter === "all" || issue.status === statusFilter;
    return blockMatch && severityMatch && statusMatch;
  });

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Vegetative": return "bg-green-500/10 text-green-700 border-green-500/20";
      case "Differentiation": return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "Flowering": return "bg-pink-500/10 text-pink-700 border-pink-500/20";
      case "Fruiting": return "bg-purple-500/10 text-purple-700 border-purple-500/20";
      default: return "bg-muted";
    }
  };

  const getECPHStatusBadge = (status: string) => {
    switch (status) {
      case "InRange":
        return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">In Range</Badge>;
      case "Marginal":
        return <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">Marginal</Badge>;
      case "OutOfRange":
        return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">Out of Range</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const exportECPHData = () => {
    const csvContent = [
      ["Date", "Time", "Location", "EC", "pH", "Status", "Consecutive Deviation Days", "Corrective Action", "Operator"].join(","),
      ...ecPhReadings.map(r => 
        [r.date, r.time, r.location, r.ec, r.ph, r.status, r.consecutiveDeviationDays, r.correctiveAction || "—", r.operator].join(",")
      )
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ec-ph-readings.csv";
    a.click();
  };

  const getIssueTypeIcon = (type: string) => {
    switch (type) {
      case "Pest": return <Leaf className="h-4 w-4" />;
      case "Disease": return <Bug className="h-4 w-4" />;
      case "Irrigation": return <Droplets className="h-4 w-4" />;
      case "Machinery": return <Wrench className="h-4 w-4" />;
      case "Labour": return <Users className="h-4 w-4" />;
      case "Weather": return <CloudRain className="h-4 w-4" />;
      default: return <CircleDot className="h-4 w-4" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "High":
        return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">High</Badge>;
      case "Medium":
        return <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">Medium</Badge>;
      case "Low":
        return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Low</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const getStatusBadge = (status: string, daysOpen: number) => {
    if (status === "Closed") {
      return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Closed</Badge>;
    }
    if (daysOpen > 3) {
      return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">Open {daysOpen}d</Badge>;
    }
    return <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">{status}</Badge>;
  };

  // Valve Tracking KPIs
  const totalValves = valvesData.length;
  const activeValves = valvesData.filter(v => v.status === "Open").length;
  const activePercent = ((activeValves / totalValves) * 100).toFixed(0);
  const maintenanceValves = valvesData.filter(v => v.status === "Under Maintenance").length;
  const maintenancePercent = ((maintenanceValves / totalValves) * 100).toFixed(0);
  const avgFlowRate = (valvesData.reduce((sum, v) => sum + v.flowRate, 0) / totalValves).toFixed(1);
  const avgPressure = (valveActionLog
    .filter(log => log.pressure > 0)
    .reduce((sum, log) => sum + log.pressure, 0) / 
    valveActionLog.filter(log => log.pressure > 0).length
  ).toFixed(1);
  
  // Check for maintenance alerts
  const today = new Date();
  const overdueValves = valvesData.filter(v => {
    const lastService = new Date(v.lastServiceDate);
    const daysSinceService = Math.floor((today.getTime() - lastService.getTime()) / (1000 * 60 * 60 * 24));
    return daysSinceService > 30;
  });
  
  // Check for inactive valves
  const inactiveValves = valvesData.filter(v => {
    const lastAction = valveActionLog.find(log => log.valveId === v.valveId);
    if (!lastAction) return true;
    const lastActionDate = new Date(lastAction.date);
    const daysSinceAction = Math.floor((today.getTime() - lastActionDate.getTime()) / (1000 * 60 * 60 * 24));
    return daysSinceAction > 7;
  });

  const getValveStatusBadge = (status: string) => {
    switch (status) {
      case "Open":
        return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Open</Badge>;
      case "Closed":
        return <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">Closed</Badge>;
      case "Under Maintenance":
        return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">Maintenance</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getValveTypeIcon = (type: string) => {
    switch (type) {
      case "Main":
        return <Gauge className="h-4 w-4" />;
      case "Fertigation":
        return <Droplets className="h-4 w-4" />;
      case "Drip":
        return <CircleDot className="h-4 w-4" />;
      case "Flush":
        return <Activity className="h-4 w-4" />;
      default:
        return <Circle className="h-4 w-4" />;
    }
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case "Open":
        return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Open</Badge>;
      case "Close":
        return <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">Close</Badge>;
      case "Maintenance":
        return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">Maintenance</Badge>;
      case "Inspection":
        return <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">Inspection</Badge>;
      default:
        return <Badge variant="outline">{action}</Badge>;
    }
  };

  // Filter valves
  const filteredValves = valvesData.filter(valve => {
    const farmMatch = valveFarmFilter === "all" || valve.farm === valveFarmFilter;
    const statusMatch = valveStatusFilter === "all" || valve.status === valveStatusFilter;
    const zoneMatch = valveZoneFilter === "all" || valve.zoneName === valveZoneFilter;
    return farmMatch && statusMatch && zoneMatch;
  });

  // Plant-state KPIs from valve data
  const totalPlants = valvesData.length * 50; // Estimate
  const plantsFlowering = valvesData.reduce((sum, v) => sum + (v.plantsFloweringPercent / 100) * 50, 0);
  const plantsFloweringPercent = ((plantsFlowering / totalPlants) * 100).toFixed(1);
  const avgHealthScore = (valvesData.reduce((sum, v) => sum + v.healthScore, 0) / valvesData.length).toFixed(1);
  const avgBrix = valvesData.filter(v => v.avgBrix > 0).reduce((sum, v, _, arr) => sum + v.avgBrix / arr.length, 0).toFixed(1);
  const totalYieldPotential = (valvesData.reduce((sum, v) => sum + v.yieldPotentialKgHa, 0) / valvesData.length).toFixed(0);
  
  // Calculate plants under stress (health score < 75 or fruit set < 50% or irrigation adequacy < 80%)
  const plantsUnderStress = valvesData.filter(v => 
    v.healthScore < 75 || (v.fruitSetPercent > 0 && v.fruitSetPercent < 50) || v.irrigationAdequacyPercent < 80
  ).length * 50;
  const plantsUnderStressPercent = ((plantsUnderStress / totalPlants) * 100).toFixed(1);
  
  // Stage distribution
  const stageDistribution = valvesData.reduce((acc, v) => {
    acc[v.primaryPlantStage] = (acc[v.primaryPlantStage] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  // Stage distribution for chart
  const stageDistributionChart = Object.entries(stageDistribution).map(([stage, count]) => ({
    stage,
    count,
  }));
  
  // Health score trend data (mock - in real app would be historical)
  const healthTrendData = [
    { date: "Oct 24", health: 85 },
    { date: "Oct 25", health: 86 },
    { date: "Oct 26", health: 84 },
    { date: "Oct 27", health: 87 },
    { date: "Oct 28", health: 85 },
    { date: "Oct 29", health: 86 },
    { date: "Oct 30", health: parseFloat(avgHealthScore) },
  ];
  
  // Brix distribution for chart
  const brixDistribution = valvesData
    .filter(v => v.avgBrix > 0)
    .map(v => ({ zone: v.zoneName, brix: v.avgBrix }));
  
  // Check for stress alerts
  const stressAlerts = valvesData.filter(v => 
    v.healthScore < 75 || 
    (v.fruitSetPercent > 0 && v.fruitSetPercent < 50) || 
    v.irrigationAdequacyPercent < 80
  );

  const getHealthScoreBadge = (score: number) => {
    if (score >= 85) {
      return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">{score}</Badge>;
    } else if (score >= 75) {
      return <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">{score}</Badge>;
    } else {
      return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">{score}</Badge>;
    }
  };

  const getIrrigationAdequacyBadge = (percent: number) => {
    if (percent >= 90) {
      return <Badge className="bg-green-500/10 text-green-700 border-green-500/20">{percent}%</Badge>;
    } else if (percent >= 80) {
      return <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">{percent}%</Badge>;
    } else {
      return <Badge className="bg-red-500/10 text-red-700 border-red-500/20">{percent}%</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Alerts */}
      {(fertigationAlert || pollinationAlert || hasActiveECPHAlert) && (
        <div className="space-y-2">
          {fertigationAlert && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Warning: No fertigation recorded in the last {daysSinceLastFertigation} days (threshold: 48 hours)
              </AlertDescription>
            </Alert>
          )}
          {pollinationAlert && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Warning: {floweringPlantsNeedingBees.length} flowering block(s) without pollination logs: {floweringPlantsNeedingBees.map(p => p.block).join(", ")}
              </AlertDescription>
            </Alert>
          )}
          {hasActiveECPHAlert && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Critical: EC/pH readings out of range for {maxConsecutiveDeviationDays} consecutive days. Immediate corrective action required.
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricsCard
          title="Avg Stem Height"
          value={`${avgStemHeight} cm`}
          subtitle="Current average"
          icon={Sprout}
          variant="blueberry"
        />
        <MetricsCard
          title="Avg Stem Thickness"
          value={`${avgStemThickness} mm`}
          subtitle="Current average"
          icon={TrendingUp}
          variant="raspberry"
        />
        <MetricsCard
          title="Avg Shoots/Plant"
          value={avgShoots}
          subtitle="Active shoots"
          icon={Sprout}
          variant="blueberry"
        />
        <MetricsCard
          title="Fruit Set Rate"
          value={`${avgFruitSet}%`}
          subtitle="Bud → Fruit"
          icon={TrendingUp}
          variant="raspberry"
        />
        <MetricsCard
          title="Hives/Hectare"
          value={hivesPerHa}
          subtitle={`${totalHives} hives total`}
          icon={Bug}
          variant="blueberry"
        />
      </div>

      {/* Stage Distribution Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">Plant Stage Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={stageDistributionData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="stage" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px"
              }}
            />
            <Bar dataKey="count" fill="hsl(var(--blueberry))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Middle Tabs */}
      <Tabs defaultValue="growth" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="growth">Growth Tracking</TabsTrigger>
          <TabsTrigger value="fertigation">Fertigation Log</TabsTrigger>
          <TabsTrigger value="pollination">Pollination</TabsTrigger>
          <TabsTrigger value="ecph">EC/pH Monitoring</TabsTrigger>
          <TabsTrigger value="photos">
            <Camera className="h-4 w-4 mr-2" />
            Photo Log
          </TabsTrigger>
        </TabsList>

        {/* Growth Tab */}
        <TabsContent value="growth" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Growth Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={growthTrendData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="week" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="height" stroke="hsl(var(--blueberry))" name="Height (cm)" strokeWidth={2} />
                <Line type="monotone" dataKey="thickness" stroke="hsl(var(--raspberry))" name="Thickness (mm)" strokeWidth={2} />
                <Line type="monotone" dataKey="shoots" stroke="hsl(var(--muted-foreground))" name="Shoots" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Plant Growth Details</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plant ID</TableHead>
                    <TableHead>Block</TableHead>
                    <TableHead>Crop</TableHead>
                    <TableHead>Date Planted</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead>Stage Start</TableHead>
                    <TableHead>Pinched</TableHead>
                    <TableHead>#Pinches</TableHead>
                    <TableHead>Height (cm)</TableHead>
                    <TableHead>Thickness (mm)</TableHead>
                    <TableHead>#Shoots</TableHead>
                    <TableHead>Bud Date</TableHead>
                    <TableHead>#Buds</TableHead>
                    <TableHead>Flowering %</TableHead>
                    <TableHead>Fruit Set %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {plantData.map((plant) => (
                    <TableRow key={plant.plantId}>
                      <TableCell className="font-medium">{plant.plantId}</TableCell>
                      <TableCell>{plant.block}</TableCell>
                      <TableCell>{plant.crop}</TableCell>
                      <TableCell>{plant.datePlanted}</TableCell>
                      <TableCell>
                        <Badge className={getStageColor(plant.stage)}>{plant.stage}</Badge>
                      </TableCell>
                      <TableCell>{plant.stageStartDate}</TableCell>
                      <TableCell>{plant.pinched}</TableCell>
                      <TableCell>{plant.pinches}</TableCell>
                      <TableCell>{plant.stemHeight}</TableCell>
                      <TableCell>{plant.stemThickness}</TableCell>
                      <TableCell>{plant.shoots}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {plant.stage === "Flowering" || plant.stage === "Fruiting" ? plant.budFormationDate : "—"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {plant.stage === "Flowering" || plant.stage === "Fruiting" ? plant.buds : "—"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {plant.stage === "Flowering" || plant.stage === "Fruiting" ? `${plant.floweringPercent}%` : "—"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {plant.stage === "Fruiting" ? `${plant.fruitSetPercent}%` : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Fertigation Tab */}
        <TabsContent value="fertigation" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricsCard
              title="Weekly Total"
              value="4,700 L"
              subtitle="Last 7 days"
              icon={Droplets}
              variant="blueberry"
            />
            <MetricsCard
              title="Monthly Total"
              value="18,200 L"
              subtitle="October 2024"
              icon={Droplets}
              variant="raspberry"
            />
            <MetricsCard
              title="Avg EC"
              value="1.85"
              subtitle="Last 4 applications"
              icon={Droplets}
              variant="blueberry"
            />
          </div>

          <Card className="p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Daily Fertigation Log</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Formula</TableHead>
                    <TableHead>Volume (L)</TableHead>
                    <TableHead>EC</TableHead>
                    <TableHead>pH</TableHead>
                    <TableHead>Operator</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fertigationData.map((fert, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{fert.date}</TableCell>
                      <TableCell>{fert.formula}</TableCell>
                      <TableCell>{fert.volume.toLocaleString()}</TableCell>
                      <TableCell>{fert.ec}</TableCell>
                      <TableCell>{fert.ph}</TableCell>
                      <TableCell>{fert.operator}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{fert.notes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Pollination Tab */}
        <TabsContent value="pollination" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricsCard
              title="Active Hives"
              value={totalHives.toString()}
              subtitle="Across all blocks"
              icon={Bug}
              variant="blueberry"
            />
            <MetricsCard
              title="Coverage"
              value={`${totalHectares} ha`}
              subtitle="Under pollination"
              icon={Bug}
              variant="raspberry"
            />
            <MetricsCard
              title="Hives/Hectare"
              value={hivesPerHa}
              subtitle="Target: 3-4/ha"
              icon={Bug}
              variant="blueberry"
            />
          </div>

          <Card className="p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Pollination Log</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>#Hives</TableHead>
                    <TableHead>Block</TableHead>
                    <TableHead>Hectares</TableHead>
                    <TableHead>Hives/Ha</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pollinationData.map((poll, idx) => {
                    const hivesPerHaVal = (poll.hives / poll.hectares).toFixed(1);
                    const isOptimal = parseFloat(hivesPerHaVal) >= 3 && parseFloat(hivesPerHaVal) <= 4;
                    return (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{poll.date}</TableCell>
                        <TableCell>{poll.hives}</TableCell>
                        <TableCell>{poll.block}</TableCell>
                        <TableCell>{poll.hectares}</TableCell>
                        <TableCell>
                          <Badge variant={isOptimal ? "default" : "destructive"}>
                            {hivesPerHaVal}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">{poll.notes}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* EC/pH Monitoring Tab */}
        <TabsContent value="ecph" className="space-y-4">
          {/* Top KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <MetricsCard
              title="Current EC"
              value={`${currentEC} mS/cm`}
              subtitle={`Target: ${ecPhTargets.targetEC}`}
              icon={Activity}
              variant={Math.abs(currentEC - ecPhTargets.targetEC) <= ecPhTargets.toleranceEC ? "success" : "warning"}
            />
            <MetricsCard
              title="EC Deviation Days"
              value={ecDeviationDays.toString()}
              subtitle={`Last 7 days`}
              icon={AlertTriangle}
              variant={ecDeviationDays > 0 ? "warning" : "success"}
            />
            <MetricsCard
              title="Current pH"
              value={currentPH.toString()}
              subtitle={`Target: ${ecPhTargets.targetPH}`}
              icon={Activity}
              variant={Math.abs(currentPH - ecPhTargets.targetPH) <= ecPhTargets.tolerancePH ? "success" : "warning"}
            />
            <MetricsCard
              title="pH Deviation Days"
              value={phDeviationDays.toString()}
              subtitle={`Last 7 days`}
              icon={AlertTriangle}
              variant={phDeviationDays > 0 ? "warning" : "success"}
            />
            <MetricsCard
              title="In-Range %"
              value={`${inRangePercent}%`}
              subtitle={`${totalReadings} readings`}
              icon={TrendingUp}
              variant="blueberry"
            />
            <MetricsCard
              title="Max Consecutive"
              value={`${maxConsecutiveDeviationDays} days`}
              subtitle={`Alert threshold: ${ecPhTargets.consecutiveThreshold}`}
              icon={AlertTriangle}
              variant={maxConsecutiveDeviationDays >= ecPhTargets.consecutiveThreshold ? "warning" : "success"}
            />
          </div>

          {/* Active Alerts Panel */}
          {activeAlerts.length > 0 && (
            <Card className="p-6 border-red-500/20 bg-red-500/5">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Active EC/pH Alerts
              </h3>
              <div className="space-y-3">
                {activeAlerts.map((alert, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-background rounded-lg border border-red-500/20">
                    <div>
                      <p className="font-medium text-sm">{alert.location} — {alert.date}</p>
                      <p className="text-xs text-muted-foreground">EC: {alert.ec} | pH: {alert.ph} | {alert.consecutiveDeviationDays} consecutive days</p>
                      {alert.correctiveAction && (
                        <p className="text-xs text-green-600 mt-1">✓ Action: {alert.correctiveAction}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {!alert.correctiveAction && (
                        <Button size="sm" variant="outline">Log Action</Button>
                      )}
                      <Button size="sm" variant="outline">View Details</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Middle - Timeline Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">EC & pH Timeline (Last 7 Days)</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-blueberry" />
                  <span>EC</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-raspberry" />
                  <span>pH</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500/20 border border-green-500" />
                  <span>Target Range</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={ecPhTimelineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis yAxisId="ec" label={{ value: 'EC (mS/cm)', angle: -90, position: 'insideLeft' }} className="text-xs" />
                <YAxis yAxisId="ph" orientation="right" label={{ value: 'pH', angle: 90, position: 'insideRight' }} className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
                
                {/* Target bands */}
                <Area 
                  yAxisId="ec" 
                  type="monotone" 
                  dataKey={() => ecPhTargets.targetEC + ecPhTargets.toleranceEC} 
                  fill="hsl(var(--success))" 
                  fillOpacity={0.1}
                  stroke="none"
                  name="EC Target Range"
                />
                <Area 
                  yAxisId="ec" 
                  type="monotone" 
                  dataKey={() => ecPhTargets.targetEC - ecPhTargets.toleranceEC} 
                  fill="white" 
                  fillOpacity={1}
                  stroke="none"
                />
                
                {/* Reference lines for targets */}
                <ReferenceLine yAxisId="ec" y={ecPhTargets.targetEC} stroke="hsl(var(--blueberry))" strokeDasharray="3 3" />
                <ReferenceLine yAxisId="ph" y={ecPhTargets.targetPH} stroke="hsl(var(--raspberry))" strokeDasharray="3 3" />
                
                {/* Actual readings */}
                <Line 
                  yAxisId="ec" 
                  type="monotone" 
                  dataKey="ec" 
                  stroke="hsl(var(--blueberry))" 
                  strokeWidth={2} 
                  dot={{ r: 4 }}
                  name="EC (mS/cm)"
                />
                <Line 
                  yAxisId="ph" 
                  type="monotone" 
                  dataKey="ph" 
                  stroke="hsl(var(--raspberry))" 
                  strokeWidth={2} 
                  dot={{ r: 4 }}
                  name="pH"
                />
              </ComposedChart>
            </ResponsiveContainer>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">
                ● Markers indicate fertigation events • Shaded area shows target EC range (±{ecPhTargets.toleranceEC} mS/cm) • Dashed lines show target values
              </p>
            </div>
          </Card>

          {/* Bottom - Readings Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">EC/pH Reading History</h3>
              <div className="flex items-center gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by block" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Blocks</SelectItem>
                    <SelectItem value="shivne-a1">Shivne A1</SelectItem>
                    <SelectItem value="mulshi-b2">Mulshi B2</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={exportECPHData} variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>EC (mS/cm)</TableHead>
                    <TableHead>pH</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Consecutive Days</TableHead>
                    <TableHead>Corrective Action</TableHead>
                    <TableHead>Operator</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ecPhReadings.map((reading, idx) => (
                    <TableRow key={idx} className={reading.status === "OutOfRange" ? "bg-red-500/5" : ""}>
                      <TableCell className="font-medium">{reading.date}</TableCell>
                      <TableCell>{reading.time}</TableCell>
                      <TableCell>{reading.location}</TableCell>
                      <TableCell>
                        <span className={Math.abs(reading.ec - ecPhTargets.targetEC) > ecPhTargets.toleranceEC ? "text-red-600 font-semibold" : ""}>
                          {reading.ec}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={Math.abs(reading.ph - ecPhTargets.targetPH) > ecPhTargets.tolerancePH ? "text-red-600 font-semibold" : ""}>
                          {reading.ph}
                        </span>
                      </TableCell>
                      <TableCell>{getECPHStatusBadge(reading.status)}</TableCell>
                      <TableCell>
                        {reading.consecutiveDeviationDays > 0 ? (
                          <Badge variant="destructive">{reading.consecutiveDeviationDays}</Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm max-w-xs truncate">
                        {reading.correctiveAction || <span className="text-muted-foreground">—</span>}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{reading.operator}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Photo Log Tab */}
        <TabsContent value="photos">
          <PhotoLog />
        </TabsContent>
      </Tabs>

      {/* Farm Issues Panel */}
      <Collapsible open={isIssuesExpanded} onOpenChange={setIsIssuesExpanded}>
        <Card className="p-6">
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Farm Issues Log
                {criticalIssues.length > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {criticalIssues.length} Critical
                  </Badge>
                )}
              </h3>
              <Button variant="ghost" size="sm">
                {isIssuesExpanded ? "Collapse" : "Expand"}
              </Button>
            </div>
          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <div className="mt-6 space-y-6">
              {/* Top KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricsCard
                  title="Active Issues"
                  value={activeIssues.toString()}
                  subtitle={`${totalIssues} total`}
                  icon={AlertTriangle}
                  variant="raspberry"
                />
                <MetricsCard
                  title="Closed %"
                  value={`${closedPercent}%`}
                  subtitle={`${closedIssues} resolved`}
                  icon={Activity}
                  variant="blueberry"
                />
                <MetricsCard
                  title="Avg Resolution"
                  value={`${avgResolutionDays}d`}
                  subtitle="Average days"
                  icon={TrendingUp}
                  variant="blueberry"
                />
                <MetricsCard
                  title="High Severity"
                  value={highSeverityCount.toString()}
                  subtitle="Open urgent issues"
                  icon={AlertTriangle}
                  variant="raspberry"
                />
              </div>

              {/* Critical Issues Alert */}
              {criticalIssues.length > 0 && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    {criticalIssues.length} critical issue(s) require immediate attention: 
                    {criticalIssues.map(i => ` ${i.id} (${i.issueType})`).join(", ")}
                  </AlertDescription>
                </Alert>
              )}

              {/* Mini Timeline */}
              <Card className="p-4 bg-muted/30">
                <h4 className="text-sm font-semibold text-foreground mb-3">Issue Timeline (Last 7 Days)</h4>
                <div className="relative h-16">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-border"></div>
                  </div>
                  <div className="relative flex justify-between items-center h-full">
                    {farmIssuesData.slice(0, 7).map((issue, idx) => (
                      <div key={issue.id} className="relative group">
                        <div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                            issue.status === "Closed" 
                              ? "bg-green-500/20 text-green-700 border-2 border-green-500" 
                              : issue.daysOpen > 3
                              ? "bg-red-500/20 text-red-700 border-2 border-red-500 animate-pulse"
                              : "bg-yellow-500/20 text-yellow-700 border-2 border-yellow-500"
                          }`}
                        >
                          {getIssueTypeIcon(issue.issueType)}
                        </div>
                        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                          <div className="bg-card border border-border rounded-lg p-3 shadow-lg min-w-[200px]">
                            <p className="font-semibold text-xs">{issue.id}</p>
                            <p className="text-xs text-muted-foreground mt-1">{issue.issueType} - {issue.block}</p>
                            <p className="text-xs mt-1">{issue.description.substring(0, 60)}...</p>
                            <div className="flex items-center gap-2 mt-2">
                              {getSeverityBadge(issue.severity)}
                              {getStatusBadge(issue.status, issue.daysOpen)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Oct 22</span>
                  <span>Today</span>
                </div>
              </Card>

              {/* Filters and Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <Select value={issueFilter} onValueChange={setIssueFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by block" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Blocks</SelectItem>
                    <SelectItem value="Shivne A1">Shivne A1</SelectItem>
                    <SelectItem value="Mulshi B2">Mulshi B2</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>

                <div className="ml-auto flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" className="bg-primary">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Issue
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Report New Farm Issue</DialogTitle>
                        <DialogDescription>
                          Document a new issue for tracking and resolution
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="issue-block">Block/Location</Label>
                            <Select>
                              <SelectTrigger id="issue-block">
                                <SelectValue placeholder="Select block" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="shivne-a1">Shivne A1</SelectItem>
                                <SelectItem value="mulshi-b2">Mulshi B2</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="issue-type">Issue Type</Label>
                            <Select>
                              <SelectTrigger id="issue-type">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pest">Pest</SelectItem>
                                <SelectItem value="disease">Disease</SelectItem>
                                <SelectItem value="irrigation">Irrigation</SelectItem>
                                <SelectItem value="machinery">Machinery</SelectItem>
                                <SelectItem value="labour">Labour</SelectItem>
                                <SelectItem value="weather">Weather</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="severity">Severity</Label>
                            <Select>
                              <SelectTrigger id="severity">
                                <SelectValue placeholder="Select severity" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="affected-area">Affected Area</Label>
                            <Input id="affected-area" placeholder="e.g., 1.5 ha or 20 rows" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea 
                            id="description" 
                            placeholder="Detailed description of the issue..."
                            rows={3}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="action-taken">Action Taken</Label>
                          <Textarea 
                            id="action-taken" 
                            placeholder="Immediate actions or corrective measures..."
                            rows={2}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="responsible">Responsible Person</Label>
                          <Input id="responsible" placeholder="Name of person assigned" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="attachment">Attach Photo/Document (Optional)</Label>
                          <Input id="attachment" type="file" accept="image/*,.pdf" />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button type="submit">Submit Issue</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </div>

              {/* Issues Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Block</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Days Open</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredIssues.map((issue) => (
                      <TableRow 
                        key={issue.id}
                        className={
                          issue.status === "Closed" 
                            ? "bg-green-500/5" 
                            : issue.daysOpen > 3
                            ? "bg-red-500/5"
                            : "bg-yellow-500/5"
                        }
                      >
                        <TableCell className="font-medium">{issue.id}</TableCell>
                        <TableCell>{issue.date}</TableCell>
                        <TableCell>{issue.block}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getIssueTypeIcon(issue.issueType)}
                            <span>{issue.issueType}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <span className="text-sm line-clamp-2">{issue.description}</span>
                        </TableCell>
                        <TableCell>{getSeverityBadge(issue.severity)}</TableCell>
                        <TableCell>{getStatusBadge(issue.status, issue.daysOpen)}</TableCell>
                        <TableCell>
                          {issue.daysOpen > 0 ? (
                            <span className={issue.daysOpen > 3 ? "text-red-600 font-semibold" : ""}>
                              {issue.daysOpen}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">View</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Valve Tracking Panel */}
      <Collapsible open={isValvesExpanded} onOpenChange={setIsValvesExpanded}>
        <Card className="p-6">
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Gauge className="h-5 w-5" />
                Valve Tracking
                {(overdueValves.length > 0 || inactiveValves.length > 0) && (
                  <Badge variant="destructive" className="ml-2">
                    {overdueValves.length + inactiveValves.length} Alerts
                  </Badge>
                )}
              </h3>
              <Button variant="ghost" size="sm">
                {isValvesExpanded ? "Collapse" : "Expand"}
              </Button>
            </div>
          </CollapsibleTrigger>
          
          <CollapsibleContent>
            <div className="mt-6 space-y-6">
              {/* Plant-State KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                <MetricsCard
                  title="% Plants Flowering"
                  value={`${plantsFloweringPercent}%`}
                  subtitle={`${Math.round(plantsFlowering)} plants`}
                  icon={Sprout}
                  variant="raspberry"
                />
                <MetricsCard
                  title="Avg Health Score"
                  value={avgHealthScore}
                  subtitle="0-100 scale"
                  icon={Activity}
                  variant={parseFloat(avgHealthScore) >= 85 ? "blueberry" : "raspberry"}
                />
                <MetricsCard
                  title="Avg Brix"
                  value={avgBrix || "N/A"}
                  subtitle="Sugar content"
                  icon={TrendingUp}
                  variant="blueberry"
                />
                <MetricsCard
                  title="Yield Potential"
                  value={totalYieldPotential}
                  subtitle="kg/ha"
                  icon={TrendingUp}
                  variant="blueberry"
                />
                <MetricsCard
                  title="% Under Stress"
                  value={`${plantsUnderStressPercent}%`}
                  subtitle={`${plantsUnderStress} plants`}
                  icon={AlertTriangle}
                  variant="raspberry"
                />
                <MetricsCard
                  title="Avg Irrig. Adequacy"
                  value={`${(valvesData.reduce((s, v) => s + v.irrigationAdequacyPercent, 0) / valvesData.length).toFixed(0)}%`}
                  subtitle="EC/pH in range"
                  icon={Droplets}
                  variant="blueberry"
                />
              </div>

              {/* Stress Alerts */}
              {stressAlerts.length > 0 && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    {stressAlerts.length} zone(s) showing stress indicators: {stressAlerts.map(v => v.valveId).join(", ")}
                    {stressAlerts.some(v => v.healthScore < 75) && " • Low health score"}
                    {stressAlerts.some(v => v.fruitSetPercent > 0 && v.fruitSetPercent < 50) && " • Low fruit set"}
                    {stressAlerts.some(v => v.irrigationAdequacyPercent < 80) && " • Poor irrigation adequacy"}
                  </AlertDescription>
                </Alert>
              )}

              {/* Charts Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Stage Distribution Chart */}
                <Card className="p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Stage Distribution by Zone</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={stageDistributionChart}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="stage" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px"
                        }}
                      />
                      <Bar dataKey="count" fill="hsl(var(--blueberry))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                {/* Health Score Trend */}
                <Card className="p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Health Score Trend (7 Days)</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={healthTrendData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="date" className="text-xs" />
                      <YAxis domain={[70, 100]} className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px"
                        }}
                      />
                      <ReferenceLine y={75} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
                      <ReferenceLine y={85} stroke="hsl(var(--success))" strokeDasharray="3 3" />
                      <Line type="monotone" dataKey="health" stroke="hsl(var(--blueberry))" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </div>

              {/* Brix Distribution Chart */}
              {brixDistribution.length > 0 && (
                <Card className="p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Brix Distribution by Zone (Fruiting Zones Only)</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={brixDistribution}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="zone" className="text-xs" angle={-45} textAnchor="end" height={80} />
                      <YAxis className="text-xs" label={{ value: 'Brix °', angle: -90, position: 'insideLeft' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px"
                        }}
                      />
                      <Bar dataKey="brix" fill="hsl(var(--raspberry))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              )}

              {/* Valve→Plant Zone Table */}
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-foreground">Valve → Plant Zone Correlation</h4>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Log Corrective Action
                    </Button>
                    <Button variant="outline" size="sm">
                      Schedule Inspection
                    </Button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Valve ID</TableHead>
                        <TableHead>Zone</TableHead>
                        <TableHead>Stage</TableHead>
                        <TableHead>Days in Stage</TableHead>
                        <TableHead>Avg Stem Ht (cm)</TableHead>
                        <TableHead>Avg Shoots</TableHead>
                        <TableHead>% Flowering</TableHead>
                        <TableHead>Avg Brix</TableHead>
                        <TableHead>Health Score</TableHead>
                        <TableHead>Irrig. Adequacy</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredValves.map((valve) => (
                        <TableRow 
                          key={valve.valveId}
                          className={valve.healthScore < 75 ? "bg-red-500/5" : ""}
                        >
                          <TableCell className="font-medium">{valve.valveId}</TableCell>
                          <TableCell>{valve.zoneName}</TableCell>
                          <TableCell>
                            <Badge className={getStageColor(valve.primaryPlantStage)}>
                              {valve.primaryPlantStage}
                            </Badge>
                          </TableCell>
                          <TableCell>{valve.daysInStage}</TableCell>
                          <TableCell>{valve.avgStemHeight}</TableCell>
                          <TableCell>{valve.avgShoots}</TableCell>
                          <TableCell>{valve.plantsFloweringPercent}%</TableCell>
                          <TableCell>{valve.avgBrix > 0 ? valve.avgBrix : "—"}</TableCell>
                          <TableCell>{getHealthScoreBadge(valve.healthScore)}</TableCell>
                          <TableCell>{getIrrigationAdequacyBadge(valve.irrigationAdequacyPercent)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              Drill Down
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>

              {/* Original Content: Top KPI Cards */}
              <div className="border-t pt-6">
                <h4 className="text-sm font-semibold text-foreground mb-4">Valve Infrastructure Metrics</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <MetricsCard
                  title="Total Valves"
                  value={totalValves.toString()}
                  subtitle="All locations"
                  icon={Gauge}
                  variant="blueberry"
                />
                <MetricsCard
                  title="Active %"
                  value={`${activePercent}%`}
                  subtitle={`${activeValves} open`}
                  icon={Activity}
                  variant="blueberry"
                />
                <MetricsCard
                  title="Under Maintenance"
                  value={`${maintenancePercent}%`}
                  subtitle={`${maintenanceValves} valves`}
                  icon={Wrench}
                  variant="raspberry"
                />
                <MetricsCard
                  title="Avg FlowRate"
                  value={`${avgFlowRate}`}
                  subtitle="L/min"
                  icon={Droplets}
                  variant="blueberry"
                />
                <MetricsCard
                  title="Avg Pressure"
                  value={`${avgPressure}`}
                  subtitle="bar"
                  icon={Gauge}
                  variant="raspberry"
                />
              </div>
            </div>

              {/* Maintenance Alerts */}
              {(overdueValves.length > 0 || inactiveValves.length > 0) && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    {overdueValves.length > 0 && `${overdueValves.length} valve(s) overdue for maintenance (>30 days). `}
                    {inactiveValves.length > 0 && `${inactiveValves.length} valve(s) not operated in >7 days.`}
                  </AlertDescription>
                </Alert>
              )}

              {/* Valve Status Grid Map */}
              <Card className="p-4 bg-muted/30">
                <h4 className="text-sm font-semibold text-foreground mb-3">Valve Status Map</h4>
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                  {valvesData.map((valve) => (
                    <div 
                      key={valve.valveId}
                      className={`relative group p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        valve.status === "Open"
                          ? "bg-green-500/10 border-green-500/30 hover:border-green-500"
                          : valve.status === "Closed"
                          ? "bg-blue-500/10 border-blue-500/30 hover:border-blue-500"
                          : "bg-red-500/10 border-red-500/30 hover:border-red-500"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        {getValveTypeIcon(valve.valveType)}
                        <span className="text-xs font-medium">{valve.valveId}</span>
                        <span className="text-[10px] text-muted-foreground">{valve.farm}</span>
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                        <div className="bg-card border border-border rounded-lg p-3 shadow-lg min-w-[220px]">
                          <p className="font-semibold text-xs">{valve.valveId}</p>
                          <p className="text-xs text-muted-foreground mt-1">{valve.zoneName}</p>
                          <div className="mt-2 space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Type:</span>
                              <span>{valve.valveType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Flow:</span>
                              <span>{valve.flowRate} L/min</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Status:</span>
                              {getValveStatusBadge(valve.status)}
                            </div>
                          </div>
                          {valve.notes && (
                            <p className="text-xs text-muted-foreground mt-2 border-t pt-2">{valve.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500/20 border border-green-500 rounded" />
                    <span>Open</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500/20 border border-blue-500 rounded" />
                    <span>Closed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500/20 border border-red-500 rounded" />
                    <span>Maintenance</span>
                  </div>
                </div>
              </Card>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-3">
                <Select value={valveFarmFilter} onValueChange={setValveFarmFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by farm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Farms</SelectItem>
                    <SelectItem value="Shivne">Shivne</SelectItem>
                    <SelectItem value="Mulshi">Mulshi</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={valveStatusFilter} onValueChange={setValveStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                    <SelectItem value="Under Maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={valveZoneFilter} onValueChange={setValveZoneFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Zones</SelectItem>
                    {Array.from(new Set(valvesData.map(v => v.zoneName))).map(zone => (
                      <SelectItem key={zone} value={zone}>{zone}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="ml-auto">
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </div>

              {/* Tabbed View */}
              <Tabs value={valveTab} onValueChange={setValveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="farm">By Farm</TabsTrigger>
                  <TabsTrigger value="action">Action Log</TabsTrigger>
                  <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
                </TabsList>

                {/* By Farm Tab */}
                <TabsContent value="farm" className="mt-4">
                  <Card className="p-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Valve ID</TableHead>
                            <TableHead>Zone</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Diameter</TableHead>
                            <TableHead>Flow Rate</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Service</TableHead>
                            <TableHead>Operator</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredValves.map((valve) => (
                            <TableRow key={valve.valveId}>
                              <TableCell className="font-medium">{valve.valveId}</TableCell>
                              <TableCell>{valve.zoneName}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  {getValveTypeIcon(valve.valveType)}
                                  <span>{valve.valveType}</span>
                                </div>
                              </TableCell>
                              <TableCell>{valve.diameter} mm</TableCell>
                              <TableCell>{valve.flowRate} L/min</TableCell>
                              <TableCell>{getValveStatusBadge(valve.status)}</TableCell>
                              <TableCell>{valve.lastServiceDate}</TableCell>
                              <TableCell className="text-sm">{valve.operator}</TableCell>
                              <TableCell>
                                <div className="flex gap-1">
                                  <Button variant="ghost" size="sm">Open</Button>
                                  <Button variant="ghost" size="sm">Close</Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </Card>
                </TabsContent>

                {/* Action Log Tab */}
                <TabsContent value="action" className="mt-4">
                  <Card className="p-4">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Time</TableHead>
                            <TableHead>Valve ID</TableHead>
                            <TableHead>Action</TableHead>
                            <TableHead>Pressure</TableHead>
                            <TableHead>Flow</TableHead>
                            <TableHead>EC</TableHead>
                            <TableHead>pH</TableHead>
                            <TableHead>Operator</TableHead>
                            <TableHead>Remarks</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {valveActionLog.map((log, idx) => (
                            <TableRow key={idx}>
                              <TableCell className="font-medium">{log.date}</TableCell>
                              <TableCell>{log.time}</TableCell>
                              <TableCell>{log.valveId}</TableCell>
                              <TableCell>{getActionBadge(log.action)}</TableCell>
                              <TableCell>{log.pressure > 0 ? `${log.pressure} bar` : "—"}</TableCell>
                              <TableCell>{log.flow > 0 ? `${log.flow} L/min` : "—"}</TableCell>
                              <TableCell>{log.ec !== null ? log.ec : "—"}</TableCell>
                              <TableCell>{log.ph !== null ? log.ph : "—"}</TableCell>
                              <TableCell className="text-sm">{log.operator}</TableCell>
                              <TableCell className="text-sm max-w-xs truncate">{log.remarks}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </Card>
                </TabsContent>

                {/* Maintenance Tab */}
                <TabsContent value="maintenance" className="mt-4">
                  <Card className="p-4">
                    <h4 className="font-semibold text-foreground mb-4">Maintenance Schedule & Alerts</h4>
                    
                    {overdueValves.length > 0 && (
                      <div className="mb-6">
                        <h5 className="text-sm font-medium text-red-600 mb-3 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Overdue Maintenance ({overdueValves.length})
                        </h5>
                        <div className="space-y-2">
                          {overdueValves.map(valve => {
                            const lastService = new Date(valve.lastServiceDate);
                            const daysSince = Math.floor((today.getTime() - lastService.getTime()) / (1000 * 60 * 60 * 24));
                            return (
                              <div key={valve.valveId} className="flex items-center justify-between p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                                <div>
                                  <p className="font-medium text-sm">{valve.valveId} - {valve.zoneName}</p>
                                  <p className="text-xs text-muted-foreground">Last service: {valve.lastServiceDate} ({daysSince} days ago)</p>
                                </div>
                                <Button variant="outline" size="sm">
                                  Schedule Service
                                </Button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {inactiveValves.length > 0 && (
                      <div className="mb-6">
                        <h5 className="text-sm font-medium text-yellow-600 mb-3 flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          Inactive Valves ({inactiveValves.length})
                        </h5>
                        <div className="space-y-2">
                          {inactiveValves.map(valve => (
                            <div key={valve.valveId} className="flex items-center justify-between p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                              <div>
                                <p className="font-medium text-sm">{valve.valveId} - {valve.zoneName}</p>
                                <p className="text-xs text-muted-foreground">Not operated in {'>'}7 days</p>
                              </div>
                              <Button variant="outline" size="sm">
                                Inspect
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h5 className="text-sm font-medium text-foreground mb-3">Upcoming Services (Next 30 Days)</h5>
                      <div className="text-sm text-muted-foreground">
                        No services scheduled in the next 30 days.
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Bottom - Plant Growth Tracking by Block */}
      <Card className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-6">Plant Growth Tracking by Block</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shivne A1 Block */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-foreground">Shivne A1 (Blueberry)</h4>
              <Badge className="bg-purple-500/10 text-purple-700 border-purple-500/20">Fruiting</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg Stem Height</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-blueberry" style={{ width: "90%" }} />
                  </div>
                  <span className="font-medium">43.5 cm</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg Stem Thickness</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-blueberry" style={{ width: "85%" }} />
                  </div>
                  <span className="font-medium">8.35 mm</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg Shoots</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-blueberry" style={{ width: "75%" }} />
                  </div>
                  <span className="font-medium">5.5</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Flowering %</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-pink-500" style={{ width: "76.5%" }} />
                  </div>
                  <span className="font-medium">76.5%</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Fruit Set %</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: "72%" }} />
                  </div>
                  <span className="font-medium">72%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mulshi B2 Block */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-foreground">Mulshi B2 (Raspberry)</h4>
              <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">Differentiation</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg Stem Height</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-raspberry" style={{ width: "70%" }} />
                  </div>
                  <span className="font-medium">35 cm</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg Stem Thickness</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-raspberry" style={{ width: "72%" }} />
                  </div>
                  <span className="font-medium">7.15 mm</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg Shoots</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-raspberry" style={{ width: "58%" }} />
                  </div>
                  <span className="font-medium">3.5</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Pinching Progress</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: "50%" }} />
                  </div>
                  <span className="font-medium">50%</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Stage Progress</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500" style={{ width: "30%" }} />
                  </div>
                  <span className="font-medium">Week 4/12</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Growth Milestones */}
        <div className="mt-8 pt-6 border-t border-border">
          <h4 className="font-semibold text-foreground mb-4">Upcoming Milestones</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5" />
              <div>
                <p className="text-sm font-medium">Mulshi B2 Pinching</p>
                <p className="text-xs text-muted-foreground">Due in 3 days</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-2 h-2 rounded-full bg-pink-500 mt-1.5" />
              <div>
                <p className="text-sm font-medium">Shivne A1 Peak Flowering</p>
                <p className="text-xs text-muted-foreground">Expected Week 8</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5" />
              <div>
                <p className="text-sm font-medium">First Harvest Ready</p>
                <p className="text-xs text-muted-foreground">Estimated 2-3 weeks</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
