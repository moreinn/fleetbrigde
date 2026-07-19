export type ApplicationStatus =
  | "PENDING"
  | "SHORTLISTED"
  | "ACCEPTED"
  | "REJECTED"
  | "WITHDRAWN";

export interface Application {
  id: string;
  postId: string;
  applicantUserId: string;

  vehicleId?: string;

  status: ApplicationStatus;

  message?: string;

  proposedBudget?: number;

  respondedAt?: string;

  createdAt: string;
  updatedAt: string;
}

export interface CreateApplicationPayload {
  message?: string;
  proposedBudget?: number;
  vehicleId?: string;
}

export interface UpdateApplicationStatusPayload {
  status:
    | "SHORTLISTED"
    | "ACCEPTED"
    | "REJECTED";
}