import { z } from "zod";

const vehicleTypes = [
  "TRUCK",
  "VAN",
  "PICKUP",
  "TRAILER",
  "BUS",
  "CAR",
  "OTHER",
] as const;

export const vehicleSchema = z.object({
  registrationNumber: z.string().min(5),

  type: z.enum(vehicleTypes),

  make: z.string().optional(),

  model: z.string().optional(),

  year: z.coerce.number().optional(),

  capacity: z.coerce.number().optional(),

  capacityUnit: z.string().optional(),

  city: z.string().optional(),

  state: z.string().optional(),

  description: z.string().optional(),
});

export type VehicleFormData = z.infer<typeof vehicleSchema>;