import { Package, TrendingDown, Truck, ArrowRightLeft } from 'lucide-react';
import StatsCard from '@/components/Dashboard/StatsCard';
import AlertsPanel from '@/components/Dashboard/AlertsPanel';
import RecentActivity from '@/components/Dashboard/RecentActivity';
import { useInventory } from '@/context/InventoryContext';

const DashboardPage = () => {
  const { medicines, orders } = useInventory();

  const totalItems = medicines.reduce((sum, med) => sum + med.quantity, 0);
  const lowStockCount = medicines.filter(med => med.quantity < med.minStock).length;
  const activeOrders = orders.filter(order => order.status !== 'delivered').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Overview of pharmacy inventory and operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Inventory"
          value={totalItems.toLocaleString()}
          change="+2.5% from last week"
          icon={Package}
          variant="default"
        />
        <StatsCard
          title="Low Stock Items"
          value={lowStockCount}
          icon={TrendingDown}
          variant="destructive"
        />
        <StatsCard
          title="Active Orders"
          value={activeOrders}
          icon={Truck}
          variant="default"
        />
        <StatsCard
          title="Medicine Types"
          value={medicines.length}
          change="+3 this month"
          icon={ArrowRightLeft}
          variant="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AlertsPanel />
        <RecentActivity />
      </div>
    </div>
  );
};

export default DashboardPage;
