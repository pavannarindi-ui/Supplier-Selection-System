import TopSuppliersCard from '../top-suppliers-card';

export default function TopSuppliersCardExample() {
  const mockTopSuppliers = [
    { name: 'Premium Suppliers', score: 0.95, cost: 7000, quality: 10, delivery: 3, reliability: 10 },
    { name: 'Tech Solutions Ltd', score: 0.87, cost: 6000, quality: 9, delivery: 4, reliability: 9 },
    { name: 'Acme Corp', score: 0.79, cost: 5000, quality: 8, delivery: 5, reliability: 9 },
  ];

  return (
    <div className="p-6">
      <TopSuppliersCard suppliers={mockTopSuppliers} />
    </div>
  );
}
