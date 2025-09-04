import { useState, useMemo } from "react";
import { Header } from "../../components/header";
import { useNominations } from "../../lib/hooks/use-nominations";
import { useDisclosure } from "@heroui/react";
import NominationDetailModal from "../../components/nomination-modal";
import NominationsTable from "../../components/nomination-table";
import StatsCards from "../../components/statscards";
import SearchAndFilter from "../../components/search-filter";
import { Nomination } from "../../lib/types";

export function AdminPage() {
  const {
    nominations = [],
    loading,
    updateNominationStatus,
  } = useNominations();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "pending" | "under-review" | "approved" | "rejected"
  >("all");
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedNomination, setSelectedNomination] =
    useState<Nomination | null>(null);

  const handleViewNomination = (nomination: Nomination) => {
    setSelectedNomination(nomination);
    onOpen();
  };

  const filtered = useMemo(() => {
    const list = nominations || [];
    return list.filter((n) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        n.subtypeTitle.toLowerCase().includes(q) ||
        n.nomineeInfo.name.toLowerCase().includes(q) ||
        (n.nomineeInfo.organization || "").toLowerCase().includes(q) ||
        n.nominatorInfo.name.toLowerCase().includes(q);

      const matchesFilter =
        statusFilter === "all" ? true : n.status === statusFilter;
      return matchesQuery && matchesFilter;
    });
  }, [nominations, query, statusFilter]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-12">
          <div className="container">
            <div className="text-center">
              <p>Loading admin dashboard...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const stats = {
    total: nominations.length,
    pending: nominations.filter((n) => n.status === "pending").length,
    underReview: nominations.filter((n) => n.status === "under-review").length,
    approved: nominations.filter((n) => n.status === "approved").length,
    rejected: nominations.filter((n) => n.status === "rejected").length,
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <Header />
      <main className="py-12">
        <div className="container space-y-8">
          <div className="mb-2">
            <h1 className="text-4xl font-bold mb-1">Admin Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Manage nominations and review submissions.
            </p>
          </div>

          <SearchAndFilter
            query={query}
            setQuery={setQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />

          <StatsCards stats={stats} />

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">All Nominations</h2>
            <NominationsTable
              nominations={filtered}
              updateNominationStatus={updateNominationStatus}
              onViewNomination={handleViewNomination}
            />
          </div>

          <NominationDetailModal
            nomination={selectedNomination}
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            updateNominationStatus={updateNominationStatus}
          />
        </div>
      </main>
    </div>
  );
}
