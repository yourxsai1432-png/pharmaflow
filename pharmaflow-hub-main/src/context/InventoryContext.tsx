import React, { createContext, useContext, useState, ReactNode } from 'react';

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

interface SupplyOrder {
  id: string;
  supplier: string;
  items: string[];
  status: 'pending' | 'in-transit' | 'delivered';
  orderDate: string;
  expectedDate: string;
}

interface Transfer {
  id: string;
  from: string;
  to: string;
  medicine: string;
  quantity: number;
  status: 'pending' | 'approved' | 'completed';
  date: string;
}

interface InventoryContextType {
  medicines: Medicine[];
  orders: SupplyOrder[];
  transfers: Transfer[];
  updateStock: (id: string, quantity: number) => void;
  // allow partial medicine data so add flows can omit id (we'll generate it here)
  addMedicine: (medicine: Partial<Medicine>) => void;
  createOrder: (order: SupplyOrder) => void;
  requestTransfer: (transfer: Transfer) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};

export const InventoryProvider = ({ children }: { children: ReactNode }) => {
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      category: 'Analgesics',
      quantity: 2500,
      minStock: 1000,
      batchNumber: 'BT2024-001',
      expiryDate: '2025-12-31',
      supplier: 'MedSupply Co.',
      location: 'Shelf A-12',
    },
    {
      id: '2',
      name: 'Amoxicillin 250mg',
      category: 'Antibiotics',
      quantity: 450,
      minStock: 500,
      batchNumber: 'BT2024-045',
      expiryDate: '2025-06-30',
      supplier: 'PharmaDirect',
      location: 'Shelf B-05',
    },
    {
      id: '3',
      name: 'Insulin Glargine',
      category: 'Diabetes',
      quantity: 120,
      minStock: 100,
      batchNumber: 'BT2024-089',
      expiryDate: '2025-03-15',
      supplier: 'DiabetesCare Inc.',
      location: 'Refrigerator R-01',
    },
  ]);

  const [orders, setOrders] = useState<SupplyOrder[]>([
    {
      id: 'ORD-001',
      supplier: 'MedSupply Co.',
      items: ['Paracetamol 500mg', 'Ibuprofen 400mg'],
      status: 'in-transit',
      orderDate: '2024-11-20',
      expectedDate: '2024-11-28',
    },
    {
      id: 'ORD-002',
      supplier: 'PharmaDirect',
      items: ['Amoxicillin 250mg'],
      status: 'pending',
      orderDate: '2024-11-22',
      expectedDate: '2024-12-01',
    },
  ]);

  const [transfers, setTransfers] = useState<Transfer[]>([
    {
      id: 'TRF-001',
      from: 'Central Pharmacy',
      to: 'Emergency Department',
      medicine: 'Morphine 10mg',
      quantity: 50,
      status: 'pending',
      date: '2024-11-25',
    },
  ]);

  const updateStock = (id: string, quantity: number) => {
    setMedicines(prev =>
      prev.map(med => (med.id === id ? { ...med, quantity } : med))
    );
  };

  const addMedicine = (medicine: Partial<Medicine>) => {
    // generate a safe id if permission or data isn't supplied
    const newMedicine: Medicine = {
      id: medicine.id ?? crypto.randomUUID(),
      name: medicine.name ?? 'New Medicine',
      category: medicine.category ?? 'Uncategorized',
      quantity: medicine.quantity ?? 0,
      minStock: medicine.minStock ?? 0,
      batchNumber: medicine.batchNumber ?? '',
      expiryDate: medicine.expiryDate ?? new Date().toISOString(),
      supplier: medicine.supplier ?? '',
      location: medicine.location ?? '',
    };
    setMedicines(prev => [...prev, newMedicine]);
  };

  const createOrder = (order: SupplyOrder) => {
    setOrders(prev => [...prev, order]);
  };

  const requestTransfer = (transfer: Transfer) => {
    setTransfers(prev => [...prev, transfer]);
  };

  return (
    <InventoryContext.Provider
      value={{
        medicines,
        orders,
        transfers,
        updateStock,
        addMedicine,
        createOrder,
        requestTransfer,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};
