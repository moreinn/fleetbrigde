import { z } from "zod";

export const uploadVehicleImagesSchema = {
  params: z.object({
    vehicleId: z.string().uuid(),
  }),
  body: z.object({
    altText: z.string().max(255).optional(),
    sortOrder: z.coerce.number().int().min(0).optional(),
  }),
};

export const getVehicleImagesSchema = {
  params: z.object({
    vehicleId: z.string().uuid(),
  }),
};

export const deleteVehicleImageSchema = {
  params: z.object({
    imageId: z.string().uuid(),
  }),
};
