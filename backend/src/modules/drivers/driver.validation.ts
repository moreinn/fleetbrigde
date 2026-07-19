import { z } from "zod";
import { LicenseType } from "@prisma/client";

export const updateDriverSchema = {
  body: z.object({
    licenseNumber: z.string().max(100).optional(),
    licenseType: z.nativeEnum(LicenseType).optional(),
    licenseExpiryDate: z.string().datetime().transform((value) => new Date(value)).optional(),
    yearsOfExperience: z.number().int().min(0).max(50).optional(),
    bio: z.string().max(1000).optional(),
    city: z.string().max(100).optional(),
    state: z.string().max(100).optional(),
    address: z.string().max(255).optional(),
  }),
};
