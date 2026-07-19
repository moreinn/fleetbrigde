import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../constants/error-codes.constant";
import { AppError } from "../errors/AppError";
import { verifyAccessToken } from "../utils/token.util";

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const authorizationHeader = req.header("authorization");

  if (!authorizationHeader?.startsWith("Bearer ")) {
    next(
      new AppError(
        "Authentication required",
        StatusCodes.UNAUTHORIZED,
        ErrorCode.UNAUTHORIZED
      )
    );
    return;
  }

  const token = authorizationHeader.slice("Bearer ".length);

  try {
    const payload = verifyAccessToken(token);

    if (!payload.sub || payload.tokenType !== "access" || !payload.role) {
      throw new AppError(
        "Invalid access token",
        StatusCodes.UNAUTHORIZED,
        ErrorCode.UNAUTHORIZED
      );
    }

    req.user = {
      id: payload.sub,
      role: payload.role,
      status: "ACTIVE",
    };

    next();
  } catch (error) {
    const jwtErrorMessage = error instanceof Error ? error.message : "Invalid access token";

    next(
      error instanceof AppError
        ? error
        : new AppError(
            jwtErrorMessage,
            StatusCodes.UNAUTHORIZED,
            ErrorCode.UNAUTHORIZED
          )
    );
  }
};
