import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useInventory } from '@/context/InventoryContext';
import { Package, Clock, CheckCircle2, Truck } from 'lucide-react';

const OrderList = () => {
  const { orders } = useInventory();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'in-transit':
        return Truck;
      case 'delivered':
        return CheckCircle2;
      default:
        return Package;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'pending':
        return 'outline';
      case 'in-transit':
        return 'default';
      case 'delivered':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const StatusIcon = getStatusIcon(order.status);
        return (
          <Card key={order.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{order.id}</CardTitle>
                <Badge variant={getStatusVariant(order.status)} className="gap-1">
                  <StatusIcon className="h-3 w-3" />
                  {order.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Supplier</p>
                  <p className="text-sm">{order.supplier}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Items</p>
                  <ul className="text-sm space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Package className="h-3 w-3 text-muted-foreground" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground pt-2 border-t">
                  <span>Ordered: {new Date(order.orderDate).toLocaleDateString()}</span>
                  <span>Expected: {new Date(order.expectedDate).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default OrderList;
