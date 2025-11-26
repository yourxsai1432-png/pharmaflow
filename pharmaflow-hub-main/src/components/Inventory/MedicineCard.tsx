import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import QRCode from 'react-qr-code';
import { Package, MapPin, Calendar, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Medicine {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  batchNumber: string;
  expiryDate: string;
  supplier: string;
  location: string;
}

interface MedicineCardProps {
  medicine: Medicine;
}

const MedicineCard = ({ medicine }: MedicineCardProps) => {
  const isLowStock = medicine.quantity < medicine.minStock;
  const stockPercentage = (medicine.quantity / medicine.minStock) * 100;

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{medicine.name}</CardTitle>
          {isLowStock && (
            <Badge variant="destructive" className="gap-1">
              <TrendingDown className="h-3 w-3" />
              Low
            </Badge>
          )}
        </div>
        <Badge variant="outline" className="w-fit">{medicine.category}</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-foreground">{medicine.quantity}</span>
          <span className="text-sm text-muted-foreground">units</span>
        </div>

        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Package className="h-3.5 w-3.5" />
            <span>Batch: {medicine.batchNumber}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            <span>Exp: {new Date(medicine.expiryDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>{medicine.location}</span>
          </div>
        </div>

        <div className="pt-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Stock Level</span>
            <span className={cn(
              "font-medium",
              isLowStock ? "text-destructive" : "text-success"
            )}>
              {stockPercentage.toFixed(0)}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                isLowStock ? "bg-destructive" : "bg-success"
              )}
              style={{ width: `${Math.min(stockPercentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded border p-2 bg-white shadow-sm">
            <QRCode
              value={JSON.stringify({
                id: medicine.id,
                name: medicine.name,
                batch: medicine.batchNumber,
                quantity: medicine.quantity,
              })}
              size={64}
            />
          </div>
          <div className="flex-1">
            <Button variant="outline" className="w-full" size="sm">
              Update Stock
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MedicineCard;
