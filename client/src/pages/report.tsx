import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navbar from "@/components/navbar";
import TopSuppliersCard from "@/components/top-suppliers-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Calendar } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import type { Supplier } from "@shared/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Report() {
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

  const handleDownloadPDF = () => {
    toast({
      title: "Info",
      description: "PDF export will be available in the next phase",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar isAuthenticated={true} onLogout={handleLogout} />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">Loading report...</div>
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
            <p className="text-muted-foreground mb-4">No suppliers to generate a report for yet.</p>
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
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Supplier Evaluation Report</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>
            <Button onClick={handleDownloadPDF} data-testid="button-download-pdf">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
          <p className="text-muted-foreground">
            Comprehensive analysis of top-performing suppliers
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Top 3 Suppliers</h2>
            <TopSuppliersCard suppliers={rankedSuppliers} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Complete Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Supplier Name</TableHead>
                    <TableHead className="text-right">Score</TableHead>
                    <TableHead className="text-right">Cost</TableHead>
                    <TableHead className="text-right">Quality</TableHead>
                    <TableHead className="text-right">Delivery</TableHead>
                    <TableHead className="text-right">Reliability</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rankedSuppliers.map((supplier, index) => (
                    <TableRow key={supplier.id}>
                      <TableCell className="font-medium">#{index + 1}</TableCell>
                      <TableCell>{supplier.name}</TableCell>
                      <TableCell className="text-right font-medium text-primary">
                        {(supplier.score * 100).toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-right">${supplier.cost.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{supplier.quality}/10</TableCell>
                      <TableCell className="text-right">{supplier.delivery} days</TableCell>
                      <TableCell className="text-right">{supplier.reliability}/10</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
