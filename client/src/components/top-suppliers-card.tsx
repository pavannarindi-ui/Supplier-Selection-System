import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

export interface TopSupplier {
  name: string;
  score: number;
  cost: number;
  quality: number;
  delivery: number;
  reliability: number;
}

interface TopSuppliersCardProps {
  suppliers: TopSupplier[];
}

export default function TopSuppliersCard({ suppliers }: TopSuppliersCardProps) {
  const topThree = suppliers.slice(0, 3);

  const getIcon = (index: number) => {
    if (index === 0) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (index === 1) return <Medal className="h-5 w-5 text-gray-400" />;
    return <Award className="h-5 w-5 text-amber-600" />;
  };

  const getRankBadge = (index: number) => {
    const ranks = ["1st Place", "2nd Place", "3rd Place"];
    return ranks[index];
  };

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {topThree.map((supplier, index) => (
        <Card key={supplier.name} className="relative">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-lg">{supplier.name}</CardTitle>
            {getIcon(index)}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" data-testid={`badge-rank-${index + 1}`}>
                {getRankBadge(index)}
              </Badge>
              <span className="text-2xl font-bold text-primary">
                {(supplier.score * 100).toFixed(1)}%
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cost:</span>
                <span className="font-medium">${supplier.cost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quality:</span>
                <span className="font-medium">{supplier.quality}/10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery:</span>
                <span className="font-medium">{supplier.delivery} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reliability:</span>
                <span className="font-medium">{supplier.reliability}/10</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
