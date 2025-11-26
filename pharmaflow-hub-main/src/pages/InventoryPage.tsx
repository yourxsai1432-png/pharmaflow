import { Plus } from 'lucide-react';
import AddMedicineDialog from '@/components/Inventory/AddMedicineDialog';
import { Button } from '@/components/ui/button';
import MedicineList from '@/components/Inventory/MedicineList';

const InventoryPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory</h1>
          <p className="text-muted-foreground">Manage medicines and stock levels</p>
        </div>
        <AddMedicineDialog />
      </div>

      <MedicineList />
    </div>
  );
};

export default InventoryPage;
