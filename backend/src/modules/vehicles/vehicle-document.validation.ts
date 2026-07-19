import { z } from "zod";
import { DocumentType } from "@prisma/client";

export const uploadVehicleDocumentSchema = {
  params: z.object({
    vehicleId: z.string().uuid(),
  }),
  body: z.object({
    documentType: z.nativeEnum(DocumentType),
    expiryDate: z.string().datetime().transform((value) => new Date(value)).optional(),
  }),
};

export const getVehicleDocumentsSchema = {
  params: z.object({
    vehicleId: z.string().uuid(),
  }),
};

export const getVehicleDocumentSchema = {
  params: z.object({
    documentId: z.string().uuid(),
  }),
};

export const deleteVehicleDocumentSchema = {
  params: z.object({
    documentId: z.string().uuid(),
  }),
};
