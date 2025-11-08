import SupplierTable from '../supplier-table';

export default function SupplierTableExample() {
  const mockSuppliers = [
    { id: '1', name: 'Acme Corp', cost: 5000, quality: 8, delivery: 5, reliability: 9 },
    { id: '2', name: 'Global Industries', cost: 4500, quality: 7, delivery: 7, reliability: 8 },
    { id: '3', name: 'Tech Solutions Ltd', cost: 6000, quality: 9, delivery: 4, reliability: 9 },
    { id: '4', name: 'Premium Suppliers', cost: 7000, quality: 10, delivery: 3, reliability: 10 },
    { id: '5', name: 'Budget Materials Co', cost: 3000, quality: 6, delivery: 10, reliability: 7 },
  ];

  return (
    <div className="p-6">
      <SupplierTable
        suppliers={mockSuppliers}
        onAddSupplier={() => console.log('Add supplier clicked')}
        onDeleteSupplier={(id) => console.log('Delete supplier:', id)}
        onUploadCSV={() => console.log('Upload CSV clicked')}
      />
    </div>
  );
}
