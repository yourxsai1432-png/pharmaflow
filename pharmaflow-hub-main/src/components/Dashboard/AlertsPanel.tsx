import { AlertTriangle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useInventory } from '@/context/InventoryContext';

const AlertsPanel = () => {
  const { medicines } = useInventory();

  const lowStockItems = medicines.filter(med => med.quantity < med.minStock);
  const expiringItems = medicines.filter(med => {
    const expiry = new Date(med.expiryDate);
    const threeMonths = new Date();
    threeMonths.setMonth(threeMonths.getMonth() + 3);
    return expiry < threeMonths;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          Active Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {lowStockItems.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="destructive" className="gap-1">
                  <AlertCircle className="h-3 w-3" />
                  Low Stock
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {lowStockItems.length} items
                </span>
              </div>
              {lowStockItems.map(item => (
                <div
                  key={item.id}
                  className="rounded-lg border border-destructive/20 bg-destructive/5 p-3"
                >
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Current: {item.quantity} | Min: {item.minStock}
                  </p>
                </div>
              ))}
            </div>
          )}

          {expiringItems.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="gap-1 border-warning text-warning">
                  <AlertCircle className="h-3 w-3" />
                  Expiring Soon
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {expiringItems.length} items
                </span>
              </div>
              {expiringItems.map(item => (
                <div
                  key={item.id}
                  className="rounded-lg border border-warning/20 bg-warning/5 p-3"
                >
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Expires: {new Date(item.expiryDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}

          {lowStockItems.length === 0 && expiringItems.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No active alerts
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AlertsPanel;
