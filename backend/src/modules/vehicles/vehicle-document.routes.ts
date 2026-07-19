import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import upload, { handleUploadErrors } from "../../core/middlewares/upload.middleware";

import {
  uploadDocument,
  getVehicleDocuments,
  getDocument,
  deleteDocument,
} from "./vehicle-document.controller";

import {
  uploadVehicleDocumentSchema,
  getVehicleDocumentsSchema,
  getVehicleDocumentSchema,
  deleteVehicleDocumentSchema,
} from "./vehicle-document.validation";

// Routes mounted under /vehicles
const vehicleDocumentsRouter = Router();

vehicleDocumentsRouter.post(
  "/:vehicleId/documents",
  requireAuth,
  upload.single("document"),
  handleUploadErrors,
  validate(uploadVehicleDocumentSchema),
  uploadDocument
);

vehicleDocumentsRouter.get(
  "/:vehicleId/documents",
  requireAuth,
  validate(getVehicleDocumentsSchema),
  getVehicleDocuments
);

// Routes mounted under /vehicle-documents
const vehicleDocumentDetailRouter = Router();

vehicleDocumentDetailRouter.get(
  "/:documentId",
  requireAuth,
  validate(getVehicleDocumentSchema),
  getDocument
);

vehicleDocumentDetailRouter.delete(
  "/:documentId",
  requireAuth,
  validate(deleteVehicleDocumentSchema),
  deleteDocument
);

export default vehicleDocumentsRouter;
export { vehicleDocumentDetailRouter };
