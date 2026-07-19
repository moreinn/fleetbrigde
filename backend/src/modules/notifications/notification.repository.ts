import { Notification, NotificationType, Prisma } from "@prisma/client";

import { prisma } from "../../database/prisma.client";

interface PaginationOptions {
  limit: number;
  offset: number;
}

interface NotificationFilters {
  isRead?: boolean;
  type?: NotificationType;
}

interface CreateNotificationData {
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
}

class NotificationRepository {
  async create(data: CreateNotificationData): Promise<Notification> {
    return prisma.notification.create({
      data,
    });
  }

  async findByUserId(
    userId: string,
    filters: NotificationFilters,
    pagination: PaginationOptions
  ) {
    const where: Prisma.NotificationWhereInput = {
      userId,
      deletedAt: null,
    };

    if (filters.isRead !== undefined) {
      where.isRead = filters.isRead;
    }

    if (filters.type) {
      where.type = filters.type;
    }

    const [notifications, total] = await Promise.all([
      prisma.notification.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.notification.count({ where }),
    ]);

    return {
      notifications,
      total,
      page: Math.floor(pagination.offset / pagination.limit) + 1,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }

  async findByIdAndUserId(
    notificationId: string,
    userId: string
  ): Promise<Notification | null> {
    return prisma.notification.findFirst({
      where: {
        id: notificationId,
        userId,
        deletedAt: null,
      },
    });
  }

  async countUnreadByUserId(userId: string): Promise<number> {
    return prisma.notification.count({
      where: {
        userId,
        isRead: false,
        deletedAt: null,
      },
    });
  }

  async markAsRead(notificationId: string): Promise<Notification> {
    return prisma.notification.update({
      where: {
        id: notificationId,
      },
      data: {
        isRead: true,
      },
    });
  }

  async markAllAsRead(userId: string): Promise<Prisma.BatchPayload> {
    return prisma.notification.updateMany({
      where: {
        userId,
        isRead: false,
        deletedAt: null,
      },
      data: {
        isRead: true,
      },
    });
  }

  async delete(notificationId: string): Promise<Notification> {
    return prisma.notification.update({
      where: {
        id: notificationId,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}

export default new NotificationRepository();
