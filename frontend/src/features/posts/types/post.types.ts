export type PostType =
  | "NEED_VEHICLE"
  | "NEED_DRIVER"
  | "VEHICLE_AVAILABLE"
  | "DRIVER_AVAILABLE";

export type PostStatus =
  | "DRAFT"
  | "ACTIVE"
  | "CLOSED"
  | "CANCELLED"
  | "REMOVED";

export interface Post {
  id: string;
  type: PostType;
  status: PostStatus;

  title: string;
  description: string;

  quantity?: number;

  city: string;
  state: string;

  offeredAmount?: number;

  startDate?: string;
  expiryDate?: string;

  createdAt: string;
  updatedAt: string;
}

export interface CreatePostPayload {
  type: PostType;

  title: string;
  description: string;

  quantity?: number;

  city: string;
  state: string;

  offeredAmount?: number;

  startDate?: string;
  expiryDate?: string;
}

export interface UpdatePostPayload
  extends Partial<CreatePostPayload> {}