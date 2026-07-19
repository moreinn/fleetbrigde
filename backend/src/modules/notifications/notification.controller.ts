import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import notificationService from "./notification.service";
import { GetNotificationsQuery } from "./notification.validation";

export const getNotifications = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const query = req.query as unknown as GetNotificationsQuery;

    const notifications = await notificationService.getNotifications(
      req.user!.id,
      query
    );

    res.status(StatusCodes.OK).json(
      successResponse("Notifications fetched successfully", notifications)
    );
  }
);

export const getUnreadCount = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const unreadCount = await notificationService.getUnreadCount(req.user!.id);

    res.status(StatusCodes.OK).json(
      successResponse("Unread notification count fetched successfully", unreadCount)
    );
  }
);

export const markNotificationAsRead = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const notification = await notificationService.markAsRead(
      req.user!.id,
      req.params.notificationId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Notification marked as read successfully", notification)
    );
  }
);

export const markAllNotificationsAsRead = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const result = await notificationService.markAllAsRead(req.user!.id);

    res.status(StatusCodes.OK).json(
      successResponse("Notifications marked as read successfully", result)
    );
  }
);

export const deleteNotification = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    await notificationService.deleteNotification(
      req.user!.id,
      req.params.notificationId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Notification deleted successfully", null)
    );
  }
);
