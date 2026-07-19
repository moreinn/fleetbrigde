import { z } from "zod";

export enum ContractStatus {
  PENDING = "PENDING",
  ACTIVE = "ACTIVE",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

const dateTimeSchema = z.string().datetime().transform((value) => new Date(value));

export const createContractSchema = {
  body: z.object({
    applicationId: z.string().uuid(),
    terms: z.string().min(1).optional(),
    agreedAmount: z.number().positive().optional(),
    startDate: dateTimeSchema.optional(),
    endDate: dateTimeSchema.optional(),
  }),
};

export const contractIdSchema = {
  params: z.object({
    contractId: z.string().uuid(),
  }),
};

export const updateContractStatusSchema = {
  params: z.object({
    contractId: z.string().uuid(),
  }),
  body: z.object({
    status: z.nativeEnum(ContractStatus),
  }),
};

export type CreateContractInput = z.infer<typeof createContractSchema.body>;
export type UpdateContractStatusInput = z.infer<
  typeof updateContractStatusSchema.body
>;
