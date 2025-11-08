import { useMemo } from "react";
import Navbar from "@/components/navbar";
import TopSuppliersCard from "@/components/top-suppliers-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Calendar } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Report() {
  const suppliers = [
    { id: '1', name: 'Acme Corp', cost: 5000, quality: 8, delivery: 5, reliability: 9 },
    { id: '2', name: 'Global Industries', cost: 4500, quality: 7, delivery: 7, reliability: 8 },
    { id: '3', name: 'Tech Solutions Ltd', cost: 6000, quality: 9, delivery: 4, reliability: 9 },
    { id: '4', name: 'Premium Suppliers', cost: 7000, quality: 10, delivery: 3, reliability: 10 },
    { id: '5', name: 'Budget Materials Co', cost: 3000, quality: 6, delivery: 10, reliability: 7 },
  ];

  const rankedSuppliers = useMemo(() => {
    const normalizeValue = (value: number, min: number, max: number) => {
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
  }, []);

  const handleDownloadPDF = () => {
    console.log('Downloading PDF report');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} onLogout={() => console.log('Logout')} />
      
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
