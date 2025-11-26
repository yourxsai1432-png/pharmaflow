import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useInventory } from '@/context/InventoryContext';
import { ArrowRight, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const TransferList = () => {
  const { transfers } = useInventory();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'approved':
        return AlertCircle;
      case 'completed':
        return CheckCircle2;
      default:
        return Clock;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'pending':
        return 'outline';
      case 'approved':
        return 'default';
      case 'completed':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-4">
      {transfers.map((transfer) => {
        const StatusIcon = getStatusIcon(transfer.status);
        return (
          <Card key={transfer.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{transfer.id}</CardTitle>
                <Badge variant={getStatusVariant(transfer.status)} className="gap-1">
                  <StatusIcon className="h-3 w-3" />
                  {transfer.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{transfer.from}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{transfer.to}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Medicine</p>
                  <p className="text-sm">{transfer.medicine}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Quantity</p>
                  <p className="text-sm">{transfer.quantity} units</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <span className="text-xs text-muted-foreground">
                    {new Date(transfer.date).toLocaleDateString()}
                  </span>
                  {transfer.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Reject</Button>
                      <Button size="sm">Approve</Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default TransferList;
