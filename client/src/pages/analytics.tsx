import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navbar from "@/components/navbar";
import AnalyticsChart from "@/components/analytics-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import type { Supplier } from "@shared/schema";

export default function Analytics() {
  const [, setLocation] = useLocation();
  const { logout } = useAuth();
  const { toast } = useToast();

  const { data: suppliers = [], isLoading } = useQuery<Supplier[]>({
    queryKey: ["/api/suppliers"],
  });

  const rankedSuppliers = useMemo(() => {
    if (suppliers.length === 0) return [];

    const normalizeValue = (value: number, min: number, max: number) => {
      if (max === min) return 1;
      return (value - min) / (max - min);
    };

    const costs = suppliers.map(s => s.cost);
    const qualities = suppliers.map(s => s.quality);
    const deliveries = suppliers.map(s => s.delivery);
    const reliabilities = suppliers.map(s => s.reliability);

    const scored = suppliers.map(supplier => {
      const normalizedQuality = normalizeValue(supplier.quality, Math.min(...qualities), Math.max(...qualities));
      const normalizedReliability = normalizeValue(supplier.reliability, Math.min(...reliabilities), Math.max(...reliabilities));
      const normalizedDelivery = 1 - normalizeValue(supplier.delivery, Math.min(...deliveries), Math.max(...deliveries));
      const normalizedCost = 1 - normalizeValue(supplier.cost, Math.min(...costs), Math.max(...costs));

      const score = (
        0.3 * normalizedQuality +
        0.3 * normalizedReliability +
        0.2 * normalizedDelivery +
        0.2 * normalizedCost
      );

      return { ...supplier, score };
    });

    return scored.sort((a, b) => b.score - a.score);
  }, [suppliers]);

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const handleExport = () => {
    const csvContent = [
      "Rank,Supplier Name,Score,Cost,Quality,Delivery,Reliability",
      ...rankedSuppliers.map((s, i) => 
        `${i + 1},${s.name},${(s.score * 100).toFixed(1)}%,${s.cost},${s.quality},${s.delivery},${s.reliability}`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `supplier-rankings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Success",
      description: "Rankings exported successfully",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar isAuthenticated={true} onLogout={handleLogout} />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">Loading analytics...</div>
        </main>
      </div>
    );
  }

  if (suppliers.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar isAuthenticated={true} onLogout={handleLogout} />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No suppliers to analyze yet.</p>
            <Button onClick={() => setLocation("/dashboard")}>Go to Dashboard</Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} onLogout={handleLogout} />
      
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
