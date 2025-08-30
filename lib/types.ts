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

export interface Nomination {
  id: string;
  categoryId: string;
  subtypeTitle: string;
  nomineeInfo: {
    name: string;
    organization: string;
    email: string;
    phone: string;
  };
  nominatorInfo: {
    name: string;
    organization: string;
    email: string;
    relationship: string;
  };
  justification: string;
  supportingDocuments?: string[];
  submittedAt: Date;
  status: "pending" | "under-review" | "approved" | "rejected";
}
