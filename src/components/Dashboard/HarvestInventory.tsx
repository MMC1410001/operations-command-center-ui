import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MetricsCard } from "./MetricsCard";
import { Package, AlertTriangle, TrendingDown, Clock } from "lucide-react";

const harvestBatches = [
  { batchId: "BLB-2025-001", farm: "Farm A", variety: "Blueberry", harvestDate: "2025-01-15", grade: "A", qtyKg: 450, expiryDate: "2025-02-05", storageTemp: "2-4°C", qcNotes: "Premium quality", status: "In Stock" },
  { batchId: "BLB-2025-002", farm: "Farm B", variety: "Blueberry", harvestDate: "2025-01-10", grade: "A", qtyKg: 380, expiryDate: "2025-01-31", storageTemp: "2-4°C", qcNotes: "Excellent firmness", status: "Near Expiry" },
  { batchId: "RAS-2025-001", farm: "Farm A", variety: "Raspberry", harvestDate: "2025-01-20", grade: "B", qtyKg: 220, expiryDate: "2025-02-03", storageTemp: "1-3°C", qcNotes: "Minor variation", status: "In Stock" },
  { batchId: "BLB-2025-003", farm: "Farm A", variety: "Blueberry", harvestDate: "2025-01-05", grade: "C", qtyKg: 150, expiryDate: "2025-01-26", storageTemp: "2-4°C", qcNotes: "Processing grade", status: "Expired" },
];

const inventoryUnits = [
  { inventoryId: "INV-P-001", batchId: "BLB-2025-001", location: "Cold Storage A", qtyKg: 200, status: "Available", expiryDate: "2025-02-05", fefoRank: 3 },
  { inventoryId: "INV-P-002", batchId: "BLB-2025-001", location: "Cold Storage A", qtyKg: 250, status: "Reserved", expiryDate: "2025-02-05", fefoRank: 3 },
  { inventoryId: "INV-P-003", batchId: "BLB-2025-002", location: "Cold Storage B", qtyKg: 380, status: "Available", expiryDate: "2025-01-31", fefoRank: 1 },
  { inventoryId: "INV-P-004", batchId: "RAS-2025-001", location: "Cold Storage A", qtyKg: 220, status: "Available", expiryDate: "2025-02-03", fefoRank: 2 },
];

const salesOrders = [
  { orderId: "SO-2025-045", customer: "Metro Foods Mumbai", product: "Blueberry", grade: "A", qtyKg: 250, total: 212500, assignedBatches: "BLB-2025-001", status: "Reserved" },
  { orderId: "SO-2025-046", customer: "Fresh Mart Delhi", product: "Blueberry", grade: "A", qtyKg: 380, total: 311600, assignedBatches: "BLB-2025-002", status: "Allocated (FEFO)" },
  { orderId: "SO-2025-047", customer: "Organic Basket Bangalore", product: "Raspberry", grade: "B", qtyKg: 220, total: 209000, assignedBatches: "RAS-2025-001", status: "Allocated (FEFO)" },
];

export const HarvestInventory = () => {
  const totalOnHandKg = inventoryUnits.filter(inv => inv.status !== "Dispatched").reduce((sum, inv) => sum + inv.qtyKg, 0);
  const daysOfInventory = (totalOnHandKg / 280).toFixed(1);
  const fefoPercentage = "67";
  const wastePercentage = "2.1";

  const getExpiryBadge = (expiryDate: string) => {
    const today = new Date("2025-01-25");
    const expiry = new Date(expiryDate);
    const days = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return <Badge variant="destructive">Expired</Badge>;
    if (days <= 5) return <Badge className="bg-amber-500">Exp {days}d</Badge>;
    return <Badge variant="outline">{days} days</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard title="On-Hand Stock" value={`${totalOnHandKg} kg`} subtitle="Available + Reserved" icon={Package} variant="blueberry" />
        <MetricsCard title="Days of Inventory" value={daysOfInventory} subtitle="Based on avg daily sales" icon={Clock} variant="default" />
        <MetricsCard title="FEFO Compliance" value={`${fefoPercentage}%`} subtitle="Orders using FEFO logic" icon={AlertTriangle} variant="success" />
        <MetricsCard title="Waste %" value={`${wastePercentage}%`} subtitle="Expired / total volume" icon={TrendingDown} variant="critical" />
      </div>

      <Tabs defaultValue="batches" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="batches">Harvest Batches</TabsTrigger>
          <TabsTrigger value="inventory">Inventory Units</TabsTrigger>
          <TabsTrigger value="orders">Sales Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="batches">
          <Card>
            <CardHeader>
              <CardTitle>Harvest Batch Traceability</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batch ID</TableHead>
                    <TableHead>Farm</TableHead>
                    <TableHead>Variety</TableHead>
                    <TableHead>Harvest Date</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Qty (kg)</TableHead>
                    <TableHead>Storage Temp</TableHead>
                    <TableHead>Expiry</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>QC Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {harvestBatches.map((batch) => (
                    <TableRow key={batch.batchId}>
                      <TableCell className="font-medium">{batch.batchId}</TableCell>
                      <TableCell>{batch.farm}</TableCell>
                      <TableCell>{batch.variety}</TableCell>
                      <TableCell>{batch.harvestDate}</TableCell>
                      <TableCell><Badge>{batch.grade}</Badge></TableCell>
                      <TableCell>{batch.qtyKg}</TableCell>
                      <TableCell>{batch.storageTemp}</TableCell>
                      <TableCell>{getExpiryBadge(batch.expiryDate)}</TableCell>
                      <TableCell>{batch.status}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{batch.qcNotes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Units (FEFO Priority)</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Inventory ID</TableHead>
                    <TableHead>Batch ID</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Qty (kg)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Expiry</TableHead>
                    <TableHead>FEFO Rank</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryUnits.sort((a, b) => a.fefoRank - b.fefoRank).map((inv) => (
                    <TableRow key={inv.inventoryId}>
                      <TableCell className="font-medium">{inv.inventoryId}</TableCell>
                      <TableCell>{inv.batchId}</TableCell>
                      <TableCell>{inv.location}</TableCell>
                      <TableCell>{inv.qtyKg}</TableCell>
                      <TableCell><Badge variant={inv.status === "Available" ? "default" : "secondary"}>{inv.status}</Badge></TableCell>
                      <TableCell>{getExpiryBadge(inv.expiryDate)}</TableCell>
                      <TableCell><Badge variant="outline">#{inv.fefoRank}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Sales Orders with Batch Assignment</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Qty (kg)</TableHead>
                    <TableHead>Total (₹)</TableHead>
                    <TableHead>Assigned Batch</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesOrders.map((order) => (
                    <TableRow key={order.orderId}>
                      <TableCell className="font-medium">{order.orderId}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.product}</TableCell>
                      <TableCell><Badge>{order.grade}</Badge></TableCell>
                      <TableCell>{order.qtyKg}</TableCell>
                      <TableCell>₹{(order.total / 1000).toFixed(0)}K</TableCell>
                      <TableCell className="font-mono text-sm">{order.assignedBatches}</TableCell>
                      <TableCell><Badge variant={order.status.includes("FEFO") ? "default" : "secondary"}>{order.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
