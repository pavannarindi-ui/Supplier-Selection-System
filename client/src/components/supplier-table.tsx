import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Trash2, Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface Supplier {
  id: string;
  name: string;
  cost: number;
  quality: number;
  delivery: number;
  reliability: number;
}

interface SupplierTableProps {
  suppliers: Supplier[];
  onAddSupplier?: () => void;
  onDeleteSupplier?: (id: string) => void;
  onUploadCSV?: () => void;
}

export default function SupplierTable({
  suppliers,
  onAddSupplier,
  onDeleteSupplier,
  onUploadCSV,
}: SupplierTableProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search suppliers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search"
          />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={onUploadCSV} data-testid="button-upload-csv">
            Upload CSV
          </Button>
          <Button onClick={onAddSupplier} data-testid="button-add-supplier">
            <Plus className="h-4 w-4 mr-2" />
            Add Supplier
          </Button>
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Supplier Name</TableHead>
              <TableHead className="text-right">Cost ($)</TableHead>
              <TableHead className="text-right">Quality (1-10)</TableHead>
              <TableHead className="text-right">Delivery (days)</TableHead>
              <TableHead className="text-right">Reliability (1-10)</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSuppliers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  {searchTerm ? "No suppliers found" : "No suppliers added yet"}
                </TableCell>
              </TableRow>
            ) : (
              filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id} className="hover-elevate">
                  <TableCell className="font-medium">{supplier.name}</TableCell>
                  <TableCell className="text-right">${supplier.cost.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{supplier.quality}</TableCell>
                  <TableCell className="text-right">{supplier.delivery}</TableCell>
                  <TableCell className="text-right">{supplier.reliability}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteSupplier?.(supplier.id)}
                      data-testid={`button-delete-${supplier.id}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
