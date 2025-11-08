import AnalyticsChart from '../analytics-chart';

export default function AnalyticsChartExample() {
  const mockRankedSuppliers = [
    { name: 'Premium Suppliers', score: 0.95, cost: 7000, quality: 10, delivery: 3, reliability: 10 },
    { name: 'Tech Solutions Ltd', score: 0.87, cost: 6000, quality: 9, delivery: 4, reliability: 9 },
    { name: 'Acme Corp', score: 0.79, cost: 5000, quality: 8, delivery: 5, reliability: 9 },
    { name: 'Global Industries', score: 0.72, cost: 4500, quality: 7, delivery: 7, reliability: 8 },
    { name: 'Budget Materials Co', score: 0.58, cost: 3000, quality: 6, delivery: 10, reliability: 7 },
  ];

  return (
    <div className="p-6">
      <AnalyticsChart suppliers={mockRankedSuppliers} />
    </div>
  );
}
