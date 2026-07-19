import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import {
  applicationIdSchema,
  createApplicationSchema,
  getMyApplicationsSchema,
  getPostApplicationsSchema,
  updateApplicationStatusSchema,
} from "./application.validation";
import {
  createApplication,
  getMyApplications,
  getPostApplications,
  updateApplicationStatus,
  withdrawApplication,
} from "./application.controller";

const router = Router();

router.post(
  "/posts/:postId/applications",
  requireAuth,
  validate(createApplicationSchema),
  createApplication
);

router.get(
  "/posts/:postId/applications",
  requireAuth,
  validate(getPostApplicationsSchema),
  getPostApplications
);

router.get(
  "/my",
  requireAuth,
  validate(getMyApplicationsSchema),
  getMyApplications
);

router.patch(
  "/:applicationId/status",
  requireAuth,
  validate(updateApplicationStatusSchema),
  updateApplicationStatus
);

router.patch(
  "/:applicationId/withdraw",
  requireAuth,
  validate(applicationIdSchema),
  withdrawApplication
);

export default router;
