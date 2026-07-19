import { Router } from "express";

import { requireAuth } from "../../core/middlewares/auth.middleware";
import { validate } from "../../core/middlewares/validate.middleware";
import { asyncHandler } from "../../core/utils/async-handler";
import { AuthController } from "./auth.controller";
import {
  loginValidationSchema,
  logoutValidationSchema,
  refreshTokenValidationSchema,
  registerValidationSchema
} from "./auth.validation";

const router = Router();
const authController = new AuthController();

router.post("/register", validate(registerValidationSchema), asyncHandler(authController.register));
router.post("/login", validate(loginValidationSchema), asyncHandler(authController.login));
router.post(
  "/refresh-token",
  validate(refreshTokenValidationSchema),
  asyncHandler(authController.refreshToken)
);
router.post("/logout", validate(logoutValidationSchema), asyncHandler(authController.logout));
router.get("/me", requireAuth, asyncHandler(authController.me));

export default router;
