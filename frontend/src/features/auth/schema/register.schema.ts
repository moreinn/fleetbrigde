import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phone: z.string().min(10),
  password: z.string().min(6),

  preferredLanguage: z.enum([
    "ENGLISH",
    "HINDI",
    "MARATHI",
  ]),

  role: z.enum([
    "COMPANY",
    "VENDOR",
    "DRIVER",
  ]),
});

export type RegisterSchema = z.infer<typeof registerSchema>;