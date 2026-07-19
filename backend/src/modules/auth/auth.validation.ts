import { UserRole } from "@prisma/client";
import { z } from "zod";

const allowedRegistrationRoles = [UserRole.COMPANY, UserRole.VENDOR, UserRole.DRIVER] as const;

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().min(7).max(32).optional(),
  password: z.string().min(8).max(128),
  preferredLanguage: z.string().trim().min(2).max(10).default("en"),
  role: z.enum(allowedRegistrationRoles)
});

export const registerValidationSchema = {
  body: registerSchema
};

export const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1).max(128)
});

export const loginValidationSchema = {
  body: loginSchema
};

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1)
});

export const refreshTokenValidationSchema = {
  body: refreshTokenSchema
};

export const logoutValidationSchema = refreshTokenValidationSchema;
