import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MetricsCard } from "./MetricsCard";
import { Users, Clock, DollarSign, Shield, GraduationCap, AlertTriangle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { useState } from "react";

const employees = [
  { empId: "EMP001", name: "Rajesh Kumar", role: "Farm Manager", department: "Farm", category: "On-roll", joinDate: "2023-01-15", status: "Active", tokenId: "T001", supervisor: "Amit Shah", site: "Farm A" },
  { empId: "EMP002", name: "Priya Singh", role: "Quality Inspector", department: "Packhouse", category: "On-roll", joinDate: "2023-03-20", status: "Active", tokenId: "T002", supervisor: "Rajesh Kumar", site: "Farm A" },
  { empId: "EMP003", name: "Mohammed Ali", role: "Logistics Coordinator", department: "Logistics", category: "Contract", joinDate: "2024-06-01", status: "Active", tokenId: "T003", supervisor: "Suresh Patil", site: "Farm B" },
  { empId: "SEA001", name: "Sunita Devi", role: "Harvest Worker", department: "Farm", category: "Seasonal", joinDate: "2024-12-01", exitDate: "2025-03-31", status: "Active", tokenId: "T101", supervisor: "Rajesh Kumar", site: "Farm A" },
  { empId: "SEA002", name: "Ramesh Yadav", role: "Packing Worker", department: "Packhouse", category: "Seasonal", joinDate: "2024-12-15", exitDate: "2025-03-31", status: "Active", tokenId: "T102", supervisor: "Priya Singh", site: "Farm A" }
];

const attendance = [
  { date: "2025-01-25", empId: "EMP001", name: "Rajesh Kumar", inTime: "07:00", outTime: "16:30", hoursWorked: 9.5, shift: "Day", status: "Present", ot: 1.5 },
  { date: "2025-01-25", empId: "EMP002", name: "Priya Singh", inTime: "08:00", outTime: "17:00", hoursWorked: 9, shift: "Day", status: "Present", ot: 1 },
  { date: "2025-01-25", empId: "SEA001", name: "Sunita Devi", inTime: "06:00", outTime: "14:00", hoursWorked: 8, shift: "Day", status: "Present", ot: 0 },
  { date: "2025-01-24", empId: "EMP001", name: "Rajesh Kumar", inTime: "07:00", outTime: "16:00", hoursWorked: 9, shift: "Day", status: "Present", ot: 1 },
  { date: "2025-01-24", empId: "SEA002", name: "Ramesh Yadav", inTime: "09:30", outTime: "17:00", hoursWorked: 7.5, shift: "Day", status: "Late", ot: 0 }
];

const payroll = [
  { empId: "EMP001", name: "Rajesh Kumar", category: "On-roll", daysWorked: 26, rate: 1200, grossPay: 31200, deductions: 3120, netPay: 28080 },
  { empId: "EMP002", name: "Priya Singh", category: "On-roll", daysWorked: 25, rate: 1000, grossPay: 25000, deductions: 2500, netPay: 22500 },
  { empId: "EMP003", name: "Mohammed Ali", category: "Contract", daysWorked: 26, rate: 950, grossPay: 24700, deductions: 1235, netPay: 23465 },
  { empId: "SEA001", name: "Sunita Devi", category: "Seasonal", daysWorked: 22, rate: 550, grossPay: 12100, deductions: 0, netPay: 12100 },
  { empId: "SEA002", name: "Ramesh Yadav", category: "Seasonal", daysWorked: 20, rate: 500, grossPay: 10000, deductions: 0, netPay: 10000 }
];

const compliance = [
  { empId: "EMP001", name: "Rajesh Kumar", aadhaar: "Yes", pan: "Yes", esi: "Yes", pf: "Yes", medical: "Valid", expiryDate: "2025-12-31", status: "Complete" },
  { empId: "EMP002", name: "Priya Singh", aadhaar: "Yes", pan: "Yes", esi: "Yes", pf: "Yes", medical: "Valid", expiryDate: "2025-11-15", status: "Complete" },
  { empId: "EMP003", name: "Mohammed Ali", aadhaar: "Yes", pan: "Yes", esi: "Pending", pf: "No", medical: "Valid", expiryDate: "2025-08-20", status: "Incomplete" },
  { empId: "SEA001", name: "Sunita Devi", aadhaar: "Yes", pan: "No", esi: "No", pf: "No", medical: "Expired", expiryDate: "2024-12-01", status: "Incomplete" }
];

const training = [
  { date: "2025-01-20", topic: "Safety Protocols - Chemical Handling", attendees: 15, trainer: "Safety Officer", department: "Farm", duration: "2 hrs" },
  { date: "2025-01-18", topic: "Quality Standards - Grading", attendees: 8, trainer: "Priya Singh", department: "Packhouse", duration: "1.5 hrs" },
  { date: "2025-01-15", topic: "First Aid Training", attendees: 25, trainer: "Medical Team", department: "All", duration: "3 hrs" },
  { date: "2025-01-10", topic: "Equipment Operation - Cold Storage", attendees: 6, trainer: "Tech Supervisor", department: "Logistics", duration: "2 hrs" }
];

const headcountByCategory = [
  { name: "On-roll", count: 45, fill: "hsl(var(--primary))" },
  { name: "Contract", count: 18, fill: "hsl(var(--chart-2))" },
  { name: "Seasonal", count: 62, fill: "hsl(var(--chart-3))" },
  { name: "Off-roll", count: 12, fill: "hsl(var(--muted))" }
];

const attendanceTrend = [
  { date: "Jan 15", attendance: 92 },
  { date: "Jan 16", attendance: 94 },
  { date: "Jan 17", attendance: 89 },
  { date: "Jan 18", attendance: 95 },
  { date: "Jan 19", attendance: 91 },
  { date: "Jan 20", attendance: 93 },
  { date: "Jan 21", attendance: 96 }
];

const wageDistribution = [
  { name: "Farm", value: 45, fill: "hsl(var(--chart-1))" },
  { name: "Packhouse", value: 28, fill: "hsl(var(--chart-2))" },
  { name: "Logistics", value: 15, fill: "hsl(var(--chart-3))" },
  { name: "Admin", value: 12, fill: "hsl(var(--chart-4))" }
];

export const HRManagement = () => {
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const totalWorkforce = headcountByCategory.reduce((sum, cat) => sum + cat.count, 0);
  const onRollPercentage = ((45 / totalWorkforce) * 100).toFixed(0);
  const offRollPercentage = (((totalWorkforce - 45) / totalWorkforce) * 100).toFixed(0);
  const attendancePercentage = 93;
  const avgHoursPerDay = 8.5;
  const wageCostPerDay = 125000;
  const compliancePercentage = 78;

  return (
    <div className="space-y-6">
      {/* Top KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard title="Total Workforce" value={totalWorkforce.toString()} subtitle="Active employees" icon={Users} variant="blueberry" />
        <MetricsCard title="On-roll %" value={`${onRollPercentage}%`} subtitle={`${offRollPercentage}% Off-roll`} icon={Users} variant="success" />
        <MetricsCard title="Attendance %" value={`${attendancePercentage}%`} subtitle="Last 7 days avg" icon={Clock} variant="default" />
        <MetricsCard title="Avg Hours/Day" value={avgHoursPerDay.toString()} subtitle="Including OT" icon={Clock} variant="raspberry" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricsCard title="Wage Cost/Day" value={`₹${(wageCostPerDay / 1000).toFixed(0)}K`} subtitle="All categories" icon={DollarSign} variant="warning" />
        <MetricsCard title="Compliance %" value={`${compliancePercentage}%`} subtitle="Docs complete" icon={Shield} variant="success" />
        <MetricsCard title="Training Sessions" value="4" subtitle="This month" icon={GraduationCap} variant="blueberry" />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <Select value={selectedDept} onValueChange={setSelectedDept}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="farm">Farm</SelectItem>
                <SelectItem value="packhouse">Packhouse</SelectItem>
                <SelectItem value="logistics">Logistics</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="on-roll">On-roll</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="seasonal">Seasonal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Middle Tabs */}
      <Tabs defaultValue="employees" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="employees">Employees</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
        </TabsList>

        <TabsContent value="employees">
          <Card>
            <CardHeader>
              <CardTitle>Employee Directory</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Emp ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Site</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((emp) => (
                    <TableRow key={emp.empId}>
                      <TableCell className="font-medium">{emp.empId}</TableCell>
                      <TableCell>{emp.name}</TableCell>
                      <TableCell>{emp.role}</TableCell>
                      <TableCell>{emp.department}</TableCell>
                      <TableCell><Badge variant={emp.category === "On-roll" ? "default" : "secondary"}>{emp.category}</Badge></TableCell>
                      <TableCell>{emp.joinDate}</TableCell>
                      <TableCell><Badge variant={emp.status === "Active" ? "default" : "outline"}>{emp.status}</Badge></TableCell>
                      <TableCell>{emp.site}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Daily Attendance Log</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Emp ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>In Time</TableHead>
                    <TableHead>Out Time</TableHead>
                    <TableHead>Hours</TableHead>
                    <TableHead>OT</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendance.map((att, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{att.date}</TableCell>
                      <TableCell className="font-medium">{att.empId}</TableCell>
                      <TableCell>{att.name}</TableCell>
                      <TableCell>{att.inTime}</TableCell>
                      <TableCell>{att.outTime}</TableCell>
                      <TableCell>{att.hoursWorked}</TableCell>
                      <TableCell>{att.ot > 0 ? <Badge className="bg-amber-500">{att.ot}h</Badge> : "-"}</TableCell>
                      <TableCell><Badge variant={att.status === "Present" ? "default" : "destructive"}>{att.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Payroll Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Emp ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Rate (₹)</TableHead>
                    <TableHead>Gross (₹)</TableHead>
                    <TableHead>Deductions (₹)</TableHead>
                    <TableHead>Net Pay (₹)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payroll.map((pay) => (
                    <TableRow key={pay.empId}>
                      <TableCell className="font-medium">{pay.empId}</TableCell>
                      <TableCell>{pay.name}</TableCell>
                      <TableCell><Badge variant="outline">{pay.category}</Badge></TableCell>
                      <TableCell>{pay.daysWorked}</TableCell>
                      <TableCell>{pay.rate}</TableCell>
                      <TableCell>{pay.grossPay.toLocaleString()}</TableCell>
                      <TableCell className="text-destructive">{pay.deductions.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">{pay.netPay.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle>Compliance & Documentation</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Emp ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Aadhaar</TableHead>
                    <TableHead>PAN</TableHead>
                    <TableHead>ESI</TableHead>
                    <TableHead>PF</TableHead>
                    <TableHead>Medical</TableHead>
                    <TableHead>Expiry</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {compliance.map((comp) => (
                    <TableRow key={comp.empId}>
                      <TableCell className="font-medium">{comp.empId}</TableCell>
                      <TableCell>{comp.name}</TableCell>
                      <TableCell><Badge variant={comp.aadhaar === "Yes" ? "default" : "destructive"}>{comp.aadhaar}</Badge></TableCell>
                      <TableCell><Badge variant={comp.pan === "Yes" ? "default" : "destructive"}>{comp.pan}</Badge></TableCell>
                      <TableCell><Badge variant={comp.esi === "Yes" ? "default" : comp.esi === "Pending" ? "outline" : "destructive"}>{comp.esi}</Badge></TableCell>
                      <TableCell><Badge variant={comp.pf === "Yes" ? "default" : "destructive"}>{comp.pf}</Badge></TableCell>
                      <TableCell><Badge variant={comp.medical === "Valid" ? "default" : "destructive"}>{comp.medical}</Badge></TableCell>
                      <TableCell>{comp.expiryDate}</TableCell>
                      <TableCell><Badge variant={comp.status === "Complete" ? "default" : "destructive"}>{comp.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training">
          <Card>
            <CardHeader>
              <CardTitle>Training & Safety Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Topic</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Attendees</TableHead>
                    <TableHead>Trainer</TableHead>
                    <TableHead>Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {training.map((train, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{train.date}</TableCell>
                      <TableCell className="font-medium">{train.topic}</TableCell>
                      <TableCell><Badge variant="outline">{train.department}</Badge></TableCell>
                      <TableCell>{train.attendees}</TableCell>
                      <TableCell>{train.trainer}</TableCell>
                      <TableCell>{train.duration}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Headcount by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={headcountByCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Trend (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Wage Distribution by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={wageDistribution} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.name}: ${entry.value}%`} outerRadius={80} fill="hsl(var(--primary))" dataKey="value">
                  {wageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Rate by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { dept: "Farm", rate: 75 },
                { dept: "Packhouse", rate: 82 },
                { dept: "Logistics", rate: 70 },
                { dept: "Admin", rate: 95 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dept" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="rate" fill="hsl(var(--chart-2))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
