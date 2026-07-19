import { z } from "zod";
import { VehicleType } from "@prisma/client";

export const createVehicleSchema = {
  body: z.object({
    registrationNumber: z.string().min(5).max(100),

    type: z.nativeEnum(VehicleType),

    make: z.string().max(100).optional(),

    model: z.string().max(100).optional(),

    year: z.number().int().min(1990).max(new Date().getFullYear() + 1).optional(),

    capacity: z.number().positive().optional(),

    capacityUnit: z.string().max(40).optional(),

    city: z.string().max(100).optional(),

    state: z.string().max(100).optional(),

    description: z.string().optional()
  })
};

export const updateVehicleSchema = {
  body: z.object({
    registrationNumber: z.string().min(5).max(100).optional(),

    type: z.nativeEnum(VehicleType).optional(),

    make: z.string().max(100).optional(),

    model: z.string().max(100).optional(),

    year: z.number().int().optional(),

    capacity: z.number().positive().optional(),

    capacityUnit: z.string().max(40).optional(),

    city: z.string().max(100).optional(),

    state: z.string().max(100).optional(),

    description: z.string().optional()
  })
};

export const vehicleIdSchema = {
  params: z.object({
    id: z.string().uuid()
  })
};