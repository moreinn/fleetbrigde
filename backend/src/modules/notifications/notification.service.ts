import { Notification, NotificationType, Prisma } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import notificationRepository from "./notification.repository";

interface GetNotificationsInput {
  isRead?: boolean;
  type?: NotificationType;
  limit?: number;
  offset?: number;
}

interface CreateNotificationInput {
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
}

class NotificationService {
  async createNotification(
    input: CreateNotificationInput
  ): Promise<Notification> {
    return notificationRepository.create(input);
  }

  async getNotifications(userId: string, input: GetNotificationsInput) {
    return notificationRepository.findByUserId(
      userId,
      {
        isRead: input.isRead,
        type: input.type,
      },
      {
        limit: input.limit ?? 20,
        offset: input.offset ?? 0,
      }
    );
  }

  async getUnreadCount(userId: string) {
    const count = await notificationRepository.countUnreadByUserId(userId);

    return { count };
  }

  async markAsRead(
    userId: string,
    notificationId: string
  ): Promise<Notification> {
    await this.getOwnedNotification(userId, notificationId);

    return notificationRepository.markAsRead(notificationId);
  }

  async markAllAsRead(userId: string): Promise<Prisma.BatchPayload> {
    return notificationRepository.markAllAsRead(userId);
  }

  async deleteNotification(
    userId: string,
    notificationId: string
  ): Promise<Notification> {
    await this.getOwnedNotification(userId, notificationId);

    return notificationRepository.delete(notificationId);
  }

  private async getOwnedNotification(
    userId: string,
    notificationId: string
  ): Promise<Notification> {
    const notification = await notificationRepository.findByIdAndUserId(
      notificationId,
      userId
    );

    if (!notification) {
      throw new AppError(
        "Notification not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return notification;
  }
}

export default new NotificationService();
