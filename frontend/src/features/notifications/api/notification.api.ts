import api from "@/lib/axios";

import type {
  Notification,
  NotificationFilters,
  NotificationResponse,
  UnreadCountResponse,
} from "../types/notification.types";

const BASE_URL = "/notifications";

export const notificationApi = {
  async getNotifications(
    params?: NotificationFilters
  ): Promise<NotificationResponse> {
    const res = await api.get(BASE_URL, {
      params,
    });

    return res.data.data;
  },

  async getUnreadCount(): Promise<UnreadCountResponse> {
    const res = await api.get(
      `${BASE_URL}/unread-count`
    );

    return res.data.data;
  },

  async markAsRead(
    notificationId: string
  ): Promise<Notification> {
    const res = await api.patch(
      `${BASE_URL}/${notificationId}/read`
    );

    return res.data.data;
  },

  async markAllAsRead() {
    const res = await api.patch(
      `${BASE_URL}/read-all`
    );

    return res.data.data;
  },

  async deleteNotification(
    notificationId: string
  ) {
    const res = await api.delete(
      `${BASE_URL}/${notificationId}`
    );

    return res.data.data;
  },
};

export default notificationApi;