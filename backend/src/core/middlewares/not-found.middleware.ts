import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../constants/error-codes.constant";
import { AppError } from "../errors/AppError";

export const notFoundMiddleware = (req: Request, _res: Response, next: NextFunction): void => {
  next(
    new AppError(
      `Route not found: ${req.method} ${req.originalUrl}`,
      StatusCodes.NOT_FOUND,
      ErrorCode.NOT_FOUND
    )
  );
};
