import { ApplicationStatus } from "@prisma/client";
import { z } from "zod";

const paginationSchema = {
  limit: z.coerce.number().int().positive().max(100).default(20),
  offset: z.coerce.number().int().nonnegative().default(0),
};

export const createApplicationSchema = {
  params: z.object({
    postId: z.string().uuid(),
  }),
  body: z.object({
    message: z.string().min(1).optional(),
    proposedBudget: z.number().positive().optional(),
    vehicleId: z.string().uuid().optional(),
  }),
};

export const getPostApplicationsSchema = {
  params: z.object({
    postId: z.string().uuid(),
  }),
  query: z.object({
    ...paginationSchema,
  }),
};

export const getMyApplicationsSchema = {
  query: z.object({
    ...paginationSchema,
  }),
};

export const updateApplicationStatusSchema = {
  params: z.object({
    applicationId: z.string().uuid(),
  }),
  body: z.object({
    status: z.enum([
      ApplicationStatus.ACCEPTED,
      ApplicationStatus.REJECTED,
    ] as const),
  }),
};

export const applicationIdSchema = {
  params: z.object({
    applicationId: z.string().uuid(),
  }),
};

export type CreateApplicationInput = z.infer<
  typeof createApplicationSchema.body
>;
export type GetApplicationsQuery = z.infer<
  typeof getPostApplicationsSchema.query
>;
export type UpdateApplicationStatusInput = z.infer<
  typeof updateApplicationStatusSchema.body
>;
