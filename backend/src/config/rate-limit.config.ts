import rateLimit from "express-rate-limit";

import { env } from "./env.config";
import { ErrorCode } from "../core/constants/error-codes.constant";

export const apiLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
    error: {
      code: ErrorCode.RATE_LIMIT_EXCEEDED,
      details: null
    }
  }
});
