import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OrderList from '@/components/SupplyChain/OrderList';

const SupplyChainPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Supply Chain</h1>
          <p className="text-muted-foreground">Track orders and deliveries</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Order
        </Button>
      </div>

      <OrderList />
    </div>
  );
};

export default SupplyChainPage;
