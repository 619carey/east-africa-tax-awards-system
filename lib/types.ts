export interface AwardSubtype {
  title: string;
  description: string;
  eligibility: string;
}

export interface AwardCategory {
  id: string;
  title: string;
  purpose: string;
  image: string;
  subtypes: AwardSubtype[];
}

// export interface Nomination {
//   id: string;
//   categoryId: string;
//   subtypeTitle: string;
//   nomineeInfo: {
//     name: string;
//     organization: string;
//     email: string;
//     phone: string;
//   };
//   nominatorInfo: {
//     name: string;
//     organization: string;
//     email: string;
//     relationship: string;
//   };
//   justification: string;
//   supportingDocuments?: string[];
//   submittedAt: Date;
//   status: "pending" | "under-review" | "approved" | "rejected";
// }

// Update the interface definitions to match the imported type
interface NomineeInfo {
  name: string;
  organization: string;
  email: string;
  phone: string;
  address?: string;
}

interface NominatorInfo {
  name: string;
  organization: string;
  email: string;
  relationship: string;
}

export interface Nomination {
  id: string;
  categoryId: string;
  subtypeTitle: string;
  justification: string;
  status: "pending" | "under-review" | "approved" | "rejected";
  submittedAt: Date;
  nomineeInfo: NomineeInfo;
  nominatorInfo: NominatorInfo;
}

interface NominationDetailModalProps {
  nomination: Nomination | null;
  isOpen: boolean;
  onOpenChange: () => void;
  updateNominationStatus: (id: string, status: Nomination["status"]) => void;
}
