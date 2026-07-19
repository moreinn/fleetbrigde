import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ZodError } from "zod";

import { env } from "../../config/env.config";
import { logger } from "../../config/logger.config";
import { ErrorCode } from "../constants/error-codes.constant";
import { AppError } from "../errors/AppError";
import { errorResponse } from "../responses/api-response";

type PrismaError = Error & {
  code?: string;
  meta?: unknown;
};

const formatZodError = (error: ZodError): unknown =>
  error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
    code: issue.code
  }));

const isPrismaKnownError = (error: unknown): error is PrismaError =>
  error instanceof Error && "code" in error && typeof (error as PrismaError).code === "string";

export const errorMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  let code = ErrorCode.INTERNAL_SERVER_ERROR;
  let message = "Internal server error";
  let details: unknown = null;
  let isOperational = false;

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    code = error.code;
    message = error.message;
    details = error.details ?? null;
    isOperational = error.isOperational;
  } else if (error instanceof ZodError) {
    statusCode = StatusCodes.BAD_REQUEST;
    code = ErrorCode.VALIDATION_ERROR;
    message = "Validation failed";
    details = formatZodError(error);
    isOperational = true;
  } else if (isPrismaKnownError(error)) {
    statusCode = StatusCodes.BAD_REQUEST;
    code = ErrorCode.DATABASE_ERROR;
    message = "Database operation failed";
    details = env.NODE_ENV === "production" ? null : { code: error.code, meta: error.meta };
  } else if (error instanceof Error && error.message === "Not allowed by CORS") {
    statusCode = StatusCodes.FORBIDDEN;
    code = ErrorCode.FORBIDDEN;
    message = error.message;
    isOperational = true;
  }

  const logPayload = {
    requestId: res.locals.requestId,
    method: req.method,
    path: req.originalUrl,
    statusCode,
    code,
    details,
    stack: error instanceof Error ? error.stack : undefined
  };

  if (statusCode >= 500 || !isOperational) {
    logger.error(message, logPayload);
  } else {
    logger.warn(message, logPayload);
  }

  res.status(statusCode).json(
    errorResponse(message, code, details, {
      requestId: res.locals.requestId,
      path: req.originalUrl
    })
  );
};
