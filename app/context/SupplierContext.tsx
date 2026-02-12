import { createContext, ReactNode, useState } from "react";

export type Supplier = {
  id: string;
  name: string;
  status: string;
  location: string;
  contactPerson: string;
  emailAddress: string;
  contactDetails: string;
  rating: number;
  paymentTerms: string;
  totalOrders: number;
};

type SupplierContextType = {
  suppliers: Supplier[];
  addSupplier: (supplier: Supplier) => void;
  removeSupplier: (id: string) => void;
};

export const SupplierContext = createContext<SupplierContextType>({
  suppliers: [],
  addSupplier: () => {},
  removeSupplier: () => {},
});

export const SupplierProvider = ({ children }: { children: ReactNode }) => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: "1",
      name: "PC4Me",
      status: "Active",
      location: "77 Gov. Ortega St, San Fernando City, La Union",
      contactPerson: "Jan Damon Albertos",
      emailAddress: "pc4me@gmail.com",
      contactDetails: "0917 500 5425",
      rating: 4,
      paymentTerms: "Net 15",
      totalOrders: 4,
    },
  ]);

  const addSupplier = (supplier: Supplier) => {
    setSuppliers((prev) => [...prev, supplier]);
  };

  const removeSupplier = (id: string) => {
    setSuppliers((prev) => prev.filter((supplier) => supplier.id !== id));
  };

  return (
    <SupplierContext.Provider
      value={{ suppliers, addSupplier, removeSupplier }}
    >
      {children}
    </SupplierContext.Provider>
  );
};
