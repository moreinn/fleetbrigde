import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import {
  deleteNotification,
  getNotifications,
  getUnreadCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "./notification.controller";
import {
  getNotificationsSchema,
  notificationIdSchema,
} from "./notification.validation";

const router = Router();

router.get(
  "/",
  requireAuth,
  validate(getNotificationsSchema),
  getNotifications
);

router.get(
  "/unread-count",
  requireAuth,
  getUnreadCount
);

router.patch(
  "/read-all",
  requireAuth,
  markAllNotificationsAsRead
);

router.patch(
  "/:notificationId/read",
  requireAuth,
  validate(notificationIdSchema),
  markNotificationAsRead
);

router.delete(
  "/:notificationId",
  requireAuth,
  validate(notificationIdSchema),
  deleteNotification
);

export default router;
