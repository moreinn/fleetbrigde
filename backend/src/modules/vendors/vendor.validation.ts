import { z } from "zod";

export const updateVendorSchema = {
  body: z.object({
    businessName: z
      .string()
      .min(2)
      .max(100)
      .optional(),

    taxId: z
      .string()
      .max(100)
      .optional(),

    address: z
      .string()
      .max(255)
      .optional(),

    city: z
      .string()
      .max(100)
      .optional(),

    state: z
      .string()
      .max(100)
      .optional(),

    description: z.string().max(1000).optional()
  })
};
