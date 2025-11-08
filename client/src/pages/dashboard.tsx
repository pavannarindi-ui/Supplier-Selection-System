import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navbar from "@/components/navbar";
import SupplierTable from "@/components/supplier-table";
import AddSupplierDialog from "@/components/add-supplier-dialog";
import CSVUploadDialog from "@/components/csv-upload-dialog";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Supplier } from "@shared/schema";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { logout } = useAuth();
  const { toast } = useToast();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showCSVDialog, setShowCSVDialog] = useState(false);

  const { data: suppliers = [], isLoading } = useQuery<Supplier[]>({
    queryKey: ["/api/suppliers"],
  });

  const createMutation = useMutation({
    mutationFn: async (supplier: any) => {
      return apiRequest("POST", "/api/suppliers", supplier);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      toast({
        title: "Success",
        description: "Supplier added successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add supplier",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/suppliers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      toast({
        title: "Success",
        description: "Supplier deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete supplier",
        variant: "destructive",
      });
    },
  });

  const bulkCreateMutation = useMutation({
    mutationFn: async (suppliers: any[]) => {
      return apiRequest("POST", "/api/suppliers/bulk", { suppliers });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      toast({
        title: "Success",
        description: "Suppliers imported successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to import suppliers",
        variant: "destructive",
      });
    },
  });

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const handleAddSupplier = (supplier: any) => {
    createMutation.mutate(supplier);
  };

  const handleDeleteSupplier = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleCSVUpload = (suppliers: any[]) => {
    bulkCreateMutation.mutate(suppliers);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar isAuthenticated={true} onLogout={handleLogout} />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">Loading suppliers...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} onLogout={handleLogout} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Supplier Dashboard</h1>
          <p className="text-muted-foreground">
            Manage and track all your suppliers in one place
          </p>
        </div>

        <SupplierTable
          suppliers={suppliers}
          onAddSupplier={() => setShowAddDialog(true)}
          onDeleteSupplier={handleDeleteSupplier}
          onUploadCSV={() => setShowCSVDialog(true)}
        />
      </main>

      <AddSupplierDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onSubmit={handleAddSupplier}
      />

      <CSVUploadDialog
        open={showCSVDialog}
        onOpenChange={setShowCSVDialog}
        onUpload={handleCSVUpload}
      />
    </div>
  );
}
