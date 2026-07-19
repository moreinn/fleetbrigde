import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes";
import companyRoutes from "../modules/companys/company.routes";
import vendorRoutes from "../modules/vendors/vendor.routes";
import driverRoutes from "../modules/drivers/driver.routes";

import vehicleRoutes from "../modules/vehicles/vehicle.routes";
import vehicleImageRoutes, {
  vehicleImageDeleteRouter,
} from "../modules/vehicles/vehicle-image.routes";
import vehicleDocumentRoutes, {
  vehicleDocumentDetailRouter,
} from "../modules/vehicles/vehicle-document.routes";

import postRoutes, {
  postDeleteRouter,
} from "../modules/posts/post.routes";

import applicationRoutes from "../modules/applications/application.routes";
import contractRoutes from "../modules/contracts/contract.routes";
import notificationRoutes from "../modules/notifications/notification.routes";
import dashboardRoutes from "../modules/dashboard/dashboard.routes";
import adminRoutes from "../modules/admin/admin.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/companies", companyRoutes);

router.use("/vendors", vendorRoutes);

router.use("/drivers", driverRoutes);

router.use("/vehicles", vehicleRoutes);
router.use("/vehicles", vehicleImageRoutes);
router.use("/vehicle-images", vehicleImageDeleteRouter);
router.use("/vehicles", vehicleDocumentRoutes);
router.use("/vehicle-documents", vehicleDocumentDetailRouter);

router.use("/posts", postRoutes);
router.use("/posts", postDeleteRouter);

router.use("/applications", applicationRoutes);

router.use("/contracts", contractRoutes);

router.use("/notifications", notificationRoutes);

router.use("/dashboard", dashboardRoutes);

router.use("/admin", adminRoutes);

export default router;