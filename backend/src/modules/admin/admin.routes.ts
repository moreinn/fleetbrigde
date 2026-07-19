import { UserRole } from "@prisma/client";
import { NextFunction, Request, Response, Router } from "express";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import { requireAuth } from "../../core/middlewares/auth.middleware";
import {
  approveDocument,
  approveVehicleDocument,
  getDashboard,
  getPendingUserDocuments,
  getPendingVehicleDocuments,
  listCompanies,
  listDrivers,
  listUsers,
  listVendors,
  rejectDocument,
  rejectVehicleDocument,
  updateUserStatus,
  verifyCompany,
  verifyDriver,
  verifyVendor,
} from "./admin.controller";

const router = Router();

const requireRole =
  (role: UserRole) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (req.user?.role !== role) {
      next(
        new AppError(
          "Admin access required",
          StatusCodes.FORBIDDEN,
          ErrorCode.FORBIDDEN
        )
      );
      return;
    }

    next();
  };

router.use(requireAuth, requireRole(UserRole.ADMIN));

router.get("/dashboard", getDashboard);
router.get("/users", listUsers);
router.get("/companies", listCompanies);
router.get("/vendors", listVendors);
router.get("/drivers", listDrivers);

router.patch("/users/:userId/status", updateUserStatus);

router.patch("/companies/:companyId/verify", verifyCompany);
router.patch("/vendors/:vendorId/verify", verifyVendor);
router.patch("/drivers/:driverId/verify", verifyDriver);

router.get("/documents/pending", getPendingUserDocuments);
router.get("/vehicle-documents/pending", getPendingVehicleDocuments);

router.patch("/documents/:documentId/approve", approveDocument);
router.patch("/documents/:documentId/reject", rejectDocument);
router.patch("/vehicle-documents/:documentId/approve", approveVehicleDocument);
router.patch("/vehicle-documents/:documentId/reject", rejectVehicleDocument);

export default router;
