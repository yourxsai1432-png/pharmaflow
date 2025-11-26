import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { useInventory } from '@/context/InventoryContext';
import { Label } from '@/components/ui/label';

interface FormValues {
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  batchNumber: string;
  expiryDate: string;
  supplier: string;
  location: string;
}

const AddMedicineDialog = () => {
  const { addMedicine } = useInventory();
  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      name: '',
      category: 'Uncategorized',
      quantity: 0,
      minStock: 0,
      batchNumber: '',
      expiryDate: new Date().toISOString().split('T')[0],
      supplier: '',
      location: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    addMedicine({
      name: data.name,
      category: data.category,
      quantity: data.quantity,
      minStock: data.minStock,
      batchNumber: data.batchNumber,
      expiryDate: data.expiryDate,
      supplier: data.supplier,
      location: data.location,
    });
    reset();
    // close dialog by form handler (DialogTrigger handles state in parent)
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2">
          + Add Medicine
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogTitle>Add Medicine</DialogTitle>
        <DialogDescription>Enter details to add a new medicine to inventory.</DialogDescription>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 mt-4">
          <div>
            <Label>Name</Label>
            <Input {...register('name', { required: true })} />
          </div>
          <div>
            <Label>Category</Label>
            <Input {...register('category')} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>Quantity</Label>
              <Input type="number" {...register('quantity', { valueAsNumber: true })} />
            </div>
            <div>
              <Label>Min Stock</Label>
              <Input type="number" {...register('minStock', { valueAsNumber: true })} />
            </div>
          </div>
          <div>
            <Label>Batch Number</Label>
            <Input {...register('batchNumber')} />
          </div>
          <div>
            <Label>Expiry Date</Label>
            <Input type="date" {...register('expiryDate')} />
          </div>
          <div>
            <Label>Supplier</Label>
            <Input {...register('supplier')} />
          </div>
          <div>
            <Label>Location</Label>
            <Input {...register('location')} />
          </div>
          <div className="flex gap-2 justify-end">
            <Button type="submit">Add</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddMedicineDialog;
