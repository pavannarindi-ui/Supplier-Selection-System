import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export interface RankedSupplier {
  name: string;
  score: number;
  cost: number;
  quality: number;
  delivery: number;
  reliability: number;
}

interface AnalyticsChartProps {
  suppliers: RankedSupplier[];
}

export default function AnalyticsChart({ suppliers }: AnalyticsChartProps) {
  const chartData = suppliers.map((supplier) => ({
    name: supplier.name,
    score: Number((supplier.score * 100).toFixed(1)),
  }));

  const getBarColor = (index: number) => {
    if (index === 0) return "hsl(var(--chart-1))";
    if (index === 1) return "hsl(var(--chart-2))";
    if (index === 2) return "hsl(var(--chart-3))";
    return "hsl(var(--chart-4))";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Supplier Rankings</CardTitle>
        <CardDescription>
          Weighted score based on Quality (30%), Reliability (30%), Delivery (20%), Cost (20%)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
              />
              <YAxis
                label={{ value: "Score (%)", angle: -90, position: "insideLeft" }}
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
