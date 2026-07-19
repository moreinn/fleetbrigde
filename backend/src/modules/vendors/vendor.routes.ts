import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";

import {
  getVendorProfile,
  updateVendorProfile,
} from "./vendor.controller";

import { updateVendorSchema } from "./vendor.validation";

const router = Router();

router.get(
  "/me",
  requireAuth,
  getVendorProfile
);

router.patch(
  "/me",
  requireAuth,
  validate(updateVendorSchema),
  updateVendorProfile
);

export default router;