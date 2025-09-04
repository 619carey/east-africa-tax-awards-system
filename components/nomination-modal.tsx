import { format } from "date-fns";
import {
  Badge,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react";
import {
  Mail,
  Phone,
  User,
  Calendar,
  Award,
  FileText,
  MapPin,
  Building,
} from "lucide-react";
import { Nomination } from "../lib/types";

interface NominationDetailModalProps {
  nomination: Nomination | null;
  isOpen: boolean;
  onOpenChange: () => void;
  updateNominationStatus: (id: string, status: Nomination["status"]) => void;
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

export default function NominationDetailModal({
  nomination,
  isOpen,
  onOpenChange,
  updateNominationStatus,
}: NominationDetailModalProps) {
  if (!nomination) return null;

  return (
    <Modal
      className="container"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="md"
      scrollBehavior="inside"
      classNames={{
        base: "bg-gray-900 border border-gray-700",
        backdrop: "bg-gray-900/80 backdrop-blur-sm",
        header: "border-b border-gray-700",
        footer: "border-t border-gray-700",
        closeButton: "hover:bg-gray-800",
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 p-6 bg-gray-800 text-white">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <User size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    {nomination.nomineeInfo.name}
                  </h2>
                  <p className="text-sm text-gray-300">
                    {nomination.nomineeInfo.organization}
                  </p>
                </div>
              </div>
              <div className="mt-2">
                <Badge
                  color={getStatusColor(nomination.status)}
                  className="uppercase"
                >
                  {nomination.status.replace("-", " ")}
                </Badge>
              </div>
            </ModalHeader>
            <ModalBody className="p-6 bg-gray-800 text-gray-200">
              <div className="space-y-6">
                {/* Award Info*/}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-white">
                    <Award size={18} className="text-primary" />
                    Award Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Category</p>
                      <p className="font-medium text-white">
                        {nomination.subtypeTitle}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Submitted</p>
                      <p className="font-medium text-white flex items-center gap-2">
                        <Calendar size={14} className="text-primary" />
                        {format(
                          nomination.submittedAt,
                          "MMM dd, yyyy 'at' HH:mm"
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-white">
                    <FileText size={18} className="text-primary" />
                    Justification
                  </h3>
                  <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
                    <p className="text-sm text-gray-200">
                      {nomination.justification}
                    </p>
                  </div>
                </div>

                {/* nominee info */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-white">
                    Nominee Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Organization</p>
                      <p className="font-medium text-white flex items-center gap-2">
                        <Building size={14} className="text-primary" />
                        {nomination.nomineeInfo.organization || "Not specified"}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="font-medium text-white flex items-center gap-2">
                        <Mail size={14} className="text-primary" />
                        {nomination.nomineeInfo.email}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Phone</p>
                      <p className="font-medium text-white flex items-center gap-2">
                        <Phone size={14} className="text-primary" />
                        {nomination.nomineeInfo.phone}
                      </p>
                    </div>
                    {nomination.nomineeInfo.address && (
                      <div className="space-y-1">
                        <p className="text-sm text-gray-400">Address</p>
                        <p className="font-medium text-white flex items-center gap-2">
                          <MapPin size={14} className="text-primary" />
                          {nomination.nomineeInfo.address}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* nominator Details */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-white">
                    Nominator Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Name</p>
                      <p className="font-medium text-white">
                        {nomination.nominatorInfo.name}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Organization</p>
                      <p className="font-medium text-white">
                        {nomination.nominatorInfo.organization}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Relationship</p>
                      <p className="font-medium text-white">
                        {nomination.nominatorInfo.relationship}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="font-medium text-white flex items-center gap-2">
                        <Mail size={14} className="text-primary" />
                        {nomination.nominatorInfo.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ModalBody>
            <ModalFooter className="p-6 bg-gray-800">
              <Button
                color="default"
                variant="light"
                onPress={onClose}
                className="text-white bg-gray-700 hover:bg-gray-600"
              >
                Close
              </Button>
              {nomination.status === "pending" && (
                <Button
                  color="primary"
                  onPress={() => {
                    updateNominationStatus(nomination.id, "under-review");
                    onClose();
                  }}
                >
                  Mark as Under Review
                </Button>
              )}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
