import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";

import {
  createVehicle,
  getVehicles,
  getVehicle,
  updateVehicle,
  deleteVehicle,
} from "./vehicle.controller";

import {
  createVehicleSchema,
  updateVehicleSchema,
  vehicleIdSchema,
} from "./vehicle.validation";

const router = Router();

router.post(
  "/",
  requireAuth,
  validate(createVehicleSchema),
  createVehicle
);

router.get(
  "/",
  requireAuth,
  getVehicles
);

router.get(
  "/:id",
  requireAuth,
  validate(vehicleIdSchema),
  getVehicle
);

router.patch(
  "/:id",
  requireAuth,
  validate(vehicleIdSchema),
  validate(updateVehicleSchema),
  updateVehicle
);

router.delete(
  "/:id",
  requireAuth,
  validate(vehicleIdSchema),
  deleteVehicle
);

export default router;