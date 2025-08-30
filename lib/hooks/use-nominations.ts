import { useState, useEffect } from "react";
import type { Nomination } from "../types";

// Mock data for demonstration - in a real app this would connect to a backend
const mockNominations: Nomination[] = [
  {
    id: "1",
    categoryId: "in-house-tax-awards",
    subtypeTitle: "In-House Tax Leader of the Year",
    nomineeInfo: {
      name: "Sarah Kimani",
      organization: "Safaricom PLC",
      email: "sarah.kimani@safaricom.co.ke",
      phone: "+254700123456",
    },
    nominatorInfo: {
      name: "John Mwangi",
      organization: "Kenya Tax Professionals Association",
      email: "john.mwangi@ktpa.co.ke",
      relationship: "Professional colleague",
    },
    justification:
      "Sarah has revolutionized tax compliance at Safaricom, implementing automated systems that reduced processing time by 60% while maintaining 100% accuracy in statutory filings.",
    submittedAt: new Date("2024-01-15"),
    status: "under-review",
  },
];

export function useNominations() {
  const [nominations, setNominations] = useState<Nomination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulation of an API call
    setTimeout(() => {
      setNominations(mockNominations);
      setLoading(false);
    }, 1000);
  }, []);

  const addNomination = (
    nomination: Omit<Nomination, "id" | "submittedAt" | "status">
  ) => {
    const newNomination: Nomination = {
      ...nomination,
      id: Date.now().toString(),
      submittedAt: new Date(),
      status: "pending",
    };
    setNominations((prev) => [...prev, newNomination]);
    return newNomination;
  };

  const updateNominationStatus = (id: string, status: Nomination["status"]) => {
    setNominations((prev) =>
      prev.map((nom) => (nom.id === id ? { ...nom, status } : nom))
    );
  };

  return {
    nominations,
    loading,
    addNomination,
    updateNominationStatus,
  };
}
