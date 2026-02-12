import { createContext, ReactNode, useContext, useState } from "react";

export type PRItem = {
  project: string;
  itemId: string;
  name: string;
  description: string;
  quantity: number;
  amount: number;
  purpose: string;
  reqDept: string;
};

export type PurchaseRequest = {
  prNo: string;
  prMaterial: string | null;
  itemDescription: string;
  branch: string | null;
  date: string;
  supplier: string | null;
  items: PRItem[];
  amount: number;
  status: string;
  purpose?: string;
  reqDept?: string;
  processedBy?: string;
  // canvassedBy?: string;
  // canvassedDate?: string;
  // canvassedDetails?: string;
  // poNo?: string;
  // finalPOStatus?: string;
  statusHistory?: { status: string; time: string }[];
};

type PRContextType = {
  requests: PurchaseRequest[];
  addRequest: (pr: PurchaseRequest) => void;
  updatePRStatus: (prNo: string, status: string) => void;
  deleteRequest: (prNo: string) => void;
  updateRequest: (prNo: string, updatedData: Partial<PurchaseRequest>) => void;
  addCanvassInfo: (prNo: string, canvassDetails: any) => void;
  addPO: (prNo: string, poNumber: string) => void;
};

const PurchaseRequestContext = createContext<PRContextType | null>(null);

export function PurchaseRequestProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<PurchaseRequest[]>([]);

  const addRequest = (pr: PurchaseRequest) => {
    // ensure items is always an array
    setRequests((prev) => [{ ...pr, items: pr.items ?? [] }, ...prev]);
  };

  const updatePRStatus = (prNo: string, status: string) => {
    setRequests((prev) =>
      prev.map((pr) => (pr.prNo === prNo ? { ...pr, status } : pr)),
    );
  };

  const deleteRequest = (prNo: string) => {
    setRequests((prev) => prev.filter((pr) => pr.prNo !== prNo));
  };

  const updateRequest = (
    prNo: string,
    updatedData: Partial<PurchaseRequest>,
  ) => {
    setRequests((prev) =>
      prev.map((pr) => (pr.prNo === prNo ? { ...pr, ...updatedData } : pr)),
    );
  };

  const addCanvassInfo = (
    prNo: string,
    canvassDetails: {
      canvassedBy?: string;
      canvassDate?: string;
      canvassDetails?: string;
    },
  ) => {
    setRequests((prev) =>
      prev.map((pr) =>
        pr.prNo === prNo
          ? { ...pr, ...canvassDetails, status: "Canvassed" }
          : pr,
      ),
    );
  };

  const addPO = (prNo: string, poNumber: string) => {
    setRequests((prev) =>
      prev.map((pr) =>
        pr.prNo === prNo
          ? { ...pr, poNumber, finalPOStatus: "Pending PO Check" }
          : pr,
      ),
    );
  };

  return (
    <PurchaseRequestContext.Provider
      value={{
        requests,
        addRequest,
        updatePRStatus,
        deleteRequest,
        updateRequest,
        addCanvassInfo,
        addPO,
      }}
    >
      {children}
    </PurchaseRequestContext.Provider>
  );
}

export function usePurchaseRequests() {
  const context = useContext(PurchaseRequestContext);
  if (!context) {
    throw new Error("usePurchaseRequests must be used within provider");
  }
  return context;
}
