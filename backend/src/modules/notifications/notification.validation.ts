import { NotificationType } from "@prisma/client";
import { z } from "zod";

const paginationSchema = {
  limit: z.coerce.number().int().positive().max(100).default(20),
  offset: z.coerce.number().int().nonnegative().default(0),
};

export const getNotificationsSchema = {
  query: z.object({
    isRead: z.coerce.boolean().optional(),
    type: z.nativeEnum(NotificationType).optional(),
    ...paginationSchema,
  }),
};

export const notificationIdSchema = {
  params: z.object({
    notificationId: z.string().uuid(),
  }),
};

export type GetNotificationsQuery = z.infer<
  typeof getNotificationsSchema.query
>;
