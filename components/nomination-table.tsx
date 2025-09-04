import { format } from "date-fns";
import { Badge, Button, Card, CardBody } from "@heroui/react";
import { Mail, Phone, User } from "lucide-react";
import { Nomination } from "../lib/types";

interface NominationsTableProps {
  nominations: Nomination[];
  updateNominationStatus: (id: string, status: Nomination["status"]) => void;
  onViewNomination: (nomination: Nomination) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "approved":
      return "success";
    case "under-review":
      return "warning";
    case "rejected":
      return "danger";
    default:
      return "default";
  }
};

export default function NominationsTable({
  nominations,
  updateNominationStatus,
  onViewNomination,
}: NominationsTableProps) {
  if (nominations.length === 0) {
    return (
      <Card>
        <CardBody className="py-12 text-center">
          <p className="text-muted-foreground">No nominations to review.</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-surface-50 text-left text-sm text-muted-foreground">
              <th className="p-4 font-medium">Nominee</th>
              <th className="p-4 font-medium">Award Category</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Submitted</th>
              <th className="p-4 font-medium">Nominated By</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {nominations.map((nomination) => (
              <tr
                key={nomination.id}
                className="border-b even:bg-surface-50/40 hover:bg-surface-100/50 transition-colors"
              >
                {/* nominee info*/}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <User size={18} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold truncate">
                        {nomination.nomineeInfo.name}
                      </h3>
                      <div className="text-sm text-muted-foreground truncate">
                        {nomination.nomineeInfo.organization}
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Mail size={12} />
                        <span className="truncate">
                          {nomination.nomineeInfo.email}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Phone size={12} />
                        <span>{nomination.nomineeInfo.phone}</span>
                      </div>
                    </div>
                  </div>
                </td>

                {/* award info */}
                <td className="p-4">
                  <div className="max-w-[200px]">
                    <div className="font-medium">{nomination.subtypeTitle}</div>
                    <div className="text-sm text-muted-foreground truncate">
                      {nomination.justification}
                    </div>
                  </div>
                </td>

                {/* status */}
                <td className="p-4">
                  <Badge
                    color={getStatusColor(nomination.status)}
                    className="uppercase whitespace-nowrap"
                  >
                    {nomination.status.replace("-", " ")}
                  </Badge>
                </td>

                {/* submission date */}
                <td className="p-4 text-sm whitespace-nowrap">
                  {format(nomination.submittedAt, "MMM dd, yyyy")}
                  <div className="text-muted-foreground text-xs">
                    {format(nomination.submittedAt, "HH:mm")}
                  </div>
                </td>

                {/* nominator info */}
                <td className="p-4">
                  <div className="text-sm">
                    {nomination.nominatorInfo.name}
                    <div className="text-muted-foreground text-xs">
                      {nomination.nominatorInfo.relationship}
                    </div>
                  </div>
                </td>

                {/* actions */}
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    {nomination.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          variant="bordered"
                          onPress={() =>
                            updateNominationStatus(
                              nomination.id,
                              "under-review"
                            )
                          }
                        >
                          Review
                        </Button>
                        <Button
                          size="sm"
                          color="success"
                          onPress={() =>
                            updateNominationStatus(nomination.id, "approved")
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          color="danger"
                          onPress={() =>
                            updateNominationStatus(nomination.id, "rejected")
                          }
                        >
                          Reject
                        </Button>
                      </>
                    )}

                    {nomination.status === "under-review" && (
                      <>
                        <Button
                          size="sm"
                          color="success"
                          onPress={() =>
                            updateNominationStatus(nomination.id, "approved")
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          color="danger"
                          onPress={() =>
                            updateNominationStatus(nomination.id, "rejected")
                          }
                        >
                          Reject
                        </Button>
                      </>
                    )}

                    <Button
                      size="sm"
                      variant="ghost"
                      onPress={() => onViewNomination(nomination)}
                    >
                      View
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
