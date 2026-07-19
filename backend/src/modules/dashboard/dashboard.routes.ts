import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import {
  getAdminDashboard,
  getCompanyDashboard,
  getDriverDashboard,
  getVendorDashboard,
} from "./dashboard.controller";

const router = Router();

router.get(
  "/company",
  requireAuth,
  getCompanyDashboard
);

router.get(
  "/vendor",
  requireAuth,
  getVendorDashboard
);

router.get(
  "/driver",
  requireAuth,
  getDriverDashboard
);

router.get(
  "/admin",
  requireAuth,
  getAdminDashboard
);

export default router;
