import { z } from "zod";
import { PostType, PostStatus } from "@prisma/client";

const postTypeSchema = z.enum([
  PostType.NEED_VEHICLE,
  PostType.NEED_DRIVER,
  PostType.VEHICLE_AVAILABLE,
  PostType.DRIVER_AVAILABLE,
] as const);

const postStatusSchema = z.enum([
  PostStatus.DRAFT,
  PostStatus.ACTIVE,
  PostStatus.CLOSED,
  PostStatus.CANCELLED,
  PostStatus.REMOVED,
] as const);

const dateTimeSchema = z.string().datetime().transform((value) => new Date(value));

const paginationSchema = {
  limit: z.coerce.number().int().positive().max(100).default(20),
  offset: z.coerce.number().int().nonnegative().default(0),
};

export const createPostSchema = {
  body: z.object({
    type: postTypeSchema,
    title: z.string().min(1).max(200),
    description: z.string().min(1),
    quantity: z.number().int().positive().optional(),
    city: z.string().min(1).max(100),
    state: z.string().min(1).max(100),
    offeredAmount: z.number().positive().nullable().optional(),
    startDate: dateTimeSchema.optional(),
    expiryDate: dateTimeSchema.optional(),
  }),
};

export const updatePostSchema = {
  params: z.object({
    postId: z.string().uuid(),
  }),
  body: z.object({
    type: postTypeSchema.optional(),
    status: postStatusSchema.optional(),
    title: z.string().min(1).max(200).optional(),
    description: z.string().min(1).optional(),
    quantity: z.number().int().positive().optional(),
    city: z.string().min(1).max(100).optional(),
    state: z.string().min(1).max(100).optional(),
    offeredAmount: z.number().positive().nullable().optional(),
    startDate: dateTimeSchema.optional(),
    expiryDate: dateTimeSchema.optional(),
  }),
};

export const getPostSchema = {
  params: z.object({
    postId: z.string().uuid(),
  }),
};

export const deletePostSchema = {
  params: z.object({
    postId: z.string().uuid(),
  }),
};

export const getPostsSchema = {
  query: z.object({
    city: z.string().optional(),
    state: z.string().optional(),
    type: postTypeSchema.optional(),
    status: postStatusSchema.optional(),
    ...paginationSchema,
  }),
};

export const getCompanyPostsSchema = {
  query: z.object({
    ...paginationSchema,
  }),
};

export type CreatePostInput = z.infer<typeof createPostSchema.body>;
export type UpdatePostInput = z.infer<typeof updatePostSchema.body>;
export type GetPostsQuery = z.infer<typeof getPostsSchema.query>;
export type GetCompanyPostsQuery = z.infer<typeof getCompanyPostsSchema.query>;
