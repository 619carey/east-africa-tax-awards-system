// import { Button } from "@heroui/react";
import { Search } from "lucide-react";

interface SearchAndFilterProps {
  query: string;
  setQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (
    filter: "all" | "pending" | "under-review" | "approved" | "rejected"
  ) => void;
}

export default function SearchAndFilter({
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
}: SearchAndFilterProps) {
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 justify-between">
      <div className="flex items-center gap-3 w-full md:w-1/2">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by nominee, organization or nominator..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border bg-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="hidden md:block">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 rounded-lg border bg-white"
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="under-review">Under review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* <div className="flex items-center gap-2">
        <Button size="sm" variant="ghost" onPress={() => { setQuery(""); setStatusFilter("all"); }}>
          <Filter className="mr-2" />
          Reset
        </Button>
        <Button size="sm" color="primary" onPress={() => window.print()}>
          Export
        </Button>
      </div> */}
    </div>
  );
}
