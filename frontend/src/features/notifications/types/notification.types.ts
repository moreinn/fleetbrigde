export type NotificationType =
  | "APPLICATION"
  | "CONTRACT"
  | "POST"
  | "SYSTEM";

export interface Notification {
  id: string;

  title: string;

  message: string;

  type: NotificationType;

  isRead: boolean;

  createdAt: string;

  updatedAt: string;
}

export interface NotificationResponse {
  notifications: Notification[];

  total: number;

  page: number;

  limit: number;

  totalPages: number;
}

export interface NotificationFilters {
  isRead?: boolean;

  type?: NotificationType;

  limit?: number;

  offset?: number;
}

export interface UnreadCountResponse {
  count: number;
}