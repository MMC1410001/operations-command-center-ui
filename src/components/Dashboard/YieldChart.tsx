import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { name: "Shivne", blueberry: 3.2, raspberry: 1.1, target: 3.5 },
  { name: "Mulshi", blueberry: 2.8, raspberry: 1.3, target: 3.5 },
];

export const YieldChart = () => {
  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground">Yield Performance</h3>
        <p className="text-sm text-muted-foreground">kg per plant vs target</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="name" className="text-xs" />
          <YAxis className="text-xs" label={{ value: "kg/plant", angle: -90, position: "insideLeft" }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: "hsl(var(--card))", 
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px"
            }}
          />
          <Legend />
          <Bar dataKey="blueberry" fill="hsl(var(--blueberry))" name="Blueberry" radius={[8, 8, 0, 0]} />
          <Bar dataKey="raspberry" fill="hsl(var(--raspberry))" name="Raspberry" radius={[8, 8, 0, 0]} />
          <Bar dataKey="target" fill="hsl(var(--muted-foreground))" name="Target" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};
