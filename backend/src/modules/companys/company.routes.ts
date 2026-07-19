import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import { asyncHandler } from "../../core/utils/async-handler";

import {
  getCompanyProfile,
  updateCompanyProfile,
} from "./company.controller";

import { updateCompanySchema } from "./company.validation";

const router = Router();

router.get(
  "/me",
  requireAuth,
  asyncHandler(getCompanyProfile)
);

router.patch(
  "/me",
  requireAuth,
  validate(updateCompanySchema),
  asyncHandler(updateCompanyProfile)
);

export default router;