import { Card, CardBody } from "@heroui/react";
import { Users, Hourglass, CheckCircle, XCircle, Clock } from "lucide-react";

interface StatsCardsProps {
  stats: {
    total: number;
    pending: number;
    underReview: number;
    approved: number;
    rejected: number;
  };
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <Card className="shadow-sm border-0">
      <CardBody className="flex items-center gap-4">
        <div className="rounded-full bg-gradient-to-br from-primary/10 to-primary/5 p-3 inline-flex items-center justify-center">
          <div className="text-primary">{icon}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">{title}</div>
          <div className="text-2xl font-semibold">{value}</div>
        </div>
      </CardBody>
    </Card>
  );
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
      <StatCard title="Total" value={stats.total} icon={<Users size={18} />} />
      <StatCard
        title="Pending"
        value={stats.pending}
        icon={<Hourglass size={18} />}
      />
      <StatCard
        title="Under review"
        value={stats.underReview}
        icon={<Clock size={18} />}
      />
      <StatCard
        title="Approved"
        value={stats.approved}
        icon={<CheckCircle size={18} />}
      />
      <StatCard
        title="Rejected"
        value={stats.rejected}
        icon={<XCircle size={18} />}
      />
    </div>
  );
}
