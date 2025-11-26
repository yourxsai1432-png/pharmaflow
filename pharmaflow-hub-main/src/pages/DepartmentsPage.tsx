import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TransferList from '@/components/Departments/TransferList';

const DepartmentsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Department Transfers</h1>
          <p className="text-muted-foreground">Manage inter-department medicine transfers</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Request Transfer
        </Button>
      </div>

      <TransferList />
    </div>
  );
};

export default DepartmentsPage;
