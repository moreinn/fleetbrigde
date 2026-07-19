import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import {
  getDriverProfile,
  updateDriverProfile,
} from "./driver.controller";
import { updateDriverSchema } from "./driver.validation";

const router = Router();

router.get("/me", requireAuth, getDriverProfile);

router.patch(
  "/me",
  requireAuth,
  validate(updateDriverSchema),
  updateDriverProfile
);

export default router;
