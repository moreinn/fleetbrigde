export type ContractStatus =
  | "PENDING"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED";

export interface Contract {
  id: string;

  applicationId: string;

  applicantUserId: string;

  postOwnerUserId: string;

  status: ContractStatus;

  terms?: string | null;

  agreedAmount?: number | null;

  startDate?: string | null;

  endDate?: string | null;

  createdAt: string;

  updatedAt: string;
}

export interface CreateContractPayload {
  applicationId: string;

  terms?: string;

  agreedAmount?: number;

  startDate?: string;

  endDate?: string;
}

export interface UpdateContractStatusPayload {
  status: ContractStatus;
}