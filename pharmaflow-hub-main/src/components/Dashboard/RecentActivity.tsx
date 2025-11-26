import { Package, Truck, ArrowRightLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const activities = [
  {
    id: 1,
    type: 'stock',
    icon: Package,
    title: 'Stock Updated',
    description: 'Paracetamol 500mg - Added 1000 units',
    time: '2 hours ago',
  },
  {
    id: 2,
    type: 'order',
    icon: Truck,
    title: 'Order Received',
    description: 'ORD-001 from MedSupply Co.',
    time: '5 hours ago',
  },
  {
    id: 3,
    type: 'transfer',
    icon: ArrowRightLeft,
    title: 'Department Transfer',
    description: 'Morphine 10mg to Emergency',
    time: '1 day ago',
  },
];

const RecentActivity = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4">
              <div className="rounded-lg bg-accent p-2">
                <activity.icon className="h-4 w-4 text-accent-foreground" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">{activity.title}</p>
                <p className="text-xs text-muted-foreground">{activity.description}</p>
              </div>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
