import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import upload, { handleUploadErrors } from "../../core/middlewares/upload.middleware";

import {
  uploadImages,
  getVehicleImages,
  deleteImage,
} from "./vehicle-image.controller";

import {
  uploadVehicleImagesSchema,
  getVehicleImagesSchema,
  deleteVehicleImageSchema,
} from "./vehicle-image.validation";

// Routes mounted under /vehicles
const vehicleImagesRouter = Router();

vehicleImagesRouter.post(
  "/:vehicleId/images",
  requireAuth,
  upload.array("images", 10),
  handleUploadErrors,
  validate(uploadVehicleImagesSchema),
  uploadImages
);

vehicleImagesRouter.get(
  "/:vehicleId/images",
  requireAuth,
  validate(getVehicleImagesSchema),
  getVehicleImages
);

// Routes mounted under /vehicle-images
const vehicleImageDeleteRouter = Router();

vehicleImageDeleteRouter.delete(
  "/:imageId",
  requireAuth,
  validate(deleteVehicleImageSchema),
  deleteImage
);

export default vehicleImagesRouter;
export { vehicleImageDeleteRouter };


