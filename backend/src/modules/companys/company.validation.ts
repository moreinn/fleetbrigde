import { z } from "zod";

export const updateCompanySchema = {
  body: z.object({
    companyName: z
      .string()
      .min(2, "Company name must be at least 2 characters")
      .max(200)
      .optional(),

    contactPerson: z.string().max(150).optional(),
    registrationNumber: z.string().max(100).optional(),
    taxId: z.string().max(100).optional(),

    website: z
      .string()
      .url("Invalid website URL")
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

    description: z
      .string()
      .max(1000)
      .optional()
  })
};
