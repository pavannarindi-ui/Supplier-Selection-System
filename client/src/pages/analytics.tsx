import { useState, useMemo } from "react";
import Navbar from "@/components/navbar";
import AnalyticsChart from "@/components/analytics-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Analytics() {
  const [suppliers] = useState([
    { id: '1', name: 'Acme Corp', cost: 5000, quality: 8, delivery: 5, reliability: 9 },
    { id: '2', name: 'Global Industries', cost: 4500, quality: 7, delivery: 7, reliability: 8 },
    { id: '3', name: 'Tech Solutions Ltd', cost: 6000, quality: 9, delivery: 4, reliability: 9 },
    { id: '4', name: 'Premium Suppliers', cost: 7000, quality: 10, delivery: 3, reliability: 10 },
    { id: '5', name: 'Budget Materials Co', cost: 3000, quality: 6, delivery: 10, reliability: 7 },
  ]);

  const rankedSuppliers = useMemo(() => {
    const normalizeValue = (value: number, min: number, max: number) => {
      return (value - min) / (max - min);
    };

    const costs = suppliers.map(s => s.cost);
    const qualities = suppliers.map(s => s.quality);
    const deliveries = suppliers.map(s => s.delivery);
    const reliabilities = suppliers.map(s => s.reliability);

    const minCost = Math.min(...costs);
    const maxCost = Math.max(...costs);
    const minQuality = Math.min(...qualities);
    const maxQuality = Math.max(...qualities);
    const minDelivery = Math.min(...deliveries);
    const maxDelivery = Math.max(...deliveries);
    const minReliability = Math.min(...reliabilities);
    const maxReliability = Math.max(...reliabilities);

    const scored = suppliers.map(supplier => {
      const normalizedQuality = normalizeValue(supplier.quality, minQuality, maxQuality);
      const normalizedReliability = normalizeValue(supplier.reliability, minReliability, maxReliability);
      const normalizedDelivery = 1 - normalizeValue(supplier.delivery, minDelivery, maxDelivery);
      const normalizedCost = 1 - normalizeValue(supplier.cost, minCost, maxCost);

      const score = (
        0.3 * normalizedQuality +
        0.3 * normalizedReliability +
        0.2 * normalizedDelivery +
        0.2 * normalizedCost
      );

      return {
        ...supplier,
        score,
      };
    });

    return scored.sort((a, b) => b.score - a.score);
  }, [suppliers]);

  const handleExport = () => {
    console.log('Exporting ranked suppliers:', rankedSuppliers);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} onLogout={() => console.log('Logout')} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Supplier Analytics</h1>
            <p className="text-muted-foreground">
              Weighted analysis and ranking of suppliers
            </p>
          </div>
          <Button onClick={handleExport} data-testid="button-export">
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quality Weight</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">30%</div>
              <p className="text-xs text-muted-foreground">Product quality rating</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reliability Weight</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">30%</div>
              <p className="text-xs text-muted-foreground">Supplier reliability score</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Delivery & Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">20% each</div>
              <p className="text-xs text-muted-foreground">Delivery time and cost factors</p>
            </CardContent>
          </Card>
        </div>

        <AnalyticsChart suppliers={rankedSuppliers} />
      </main>
    </div>
  );
}
