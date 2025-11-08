import { useState } from "react";
import Navbar from "@/components/navbar";
import SupplierTable from "@/components/supplier-table";
import AddSupplierDialog from "@/components/add-supplier-dialog";
import CSVUploadDialog from "@/components/csv-upload-dialog";

export default function Dashboard() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showCSVDialog, setShowCSVDialog] = useState(false);
  
  const [suppliers, setSuppliers] = useState([
    { id: '1', name: 'Acme Corp', cost: 5000, quality: 8, delivery: 5, reliability: 9 },
    { id: '2', name: 'Global Industries', cost: 4500, quality: 7, delivery: 7, reliability: 8 },
    { id: '3', name: 'Tech Solutions Ltd', cost: 6000, quality: 9, delivery: 4, reliability: 9 },
    { id: '4', name: 'Premium Suppliers', cost: 7000, quality: 10, delivery: 3, reliability: 10 },
    { id: '5', name: 'Budget Materials Co', cost: 3000, quality: 6, delivery: 10, reliability: 7 },
  ]);

  const handleAddSupplier = (supplier: any) => {
    const newSupplier = {
      id: Date.now().toString(),
      ...supplier,
    };
    setSuppliers([...suppliers, newSupplier]);
    console.log('Supplier added:', newSupplier);
  };

  const handleDeleteSupplier = (id: string) => {
    setSuppliers(suppliers.filter(s => s.id !== id));
    console.log('Supplier deleted:', id);
  };

  const handleCSVUpload = (file: File) => {
    console.log('CSV uploaded:', file.name);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAuthenticated={true} onLogout={() => console.log('Logout')} />
      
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
