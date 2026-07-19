import multer, { MulterError } from "multer";
import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

import { AppError } from "../errors/AppError";
import { ErrorCode } from "../constants/error-codes.constant";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB per file
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const storage = multer.memoryStorage();

const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
): void => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(
      new AppError(
        "Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed",
        StatusCodes.BAD_REQUEST,
        ErrorCode.VALIDATION_ERROR
      )
    );
    return;
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

export const handleUploadErrors = (
  err: Error,
  _req: Request,
  _res: Response,
  next: NextFunction
): void => {
  if (err instanceof MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      next(
        new AppError(
          `File size exceeds maximum limit of ${MAX_FILE_SIZE / (1024 * 1024)}MB`,
          StatusCodes.BAD_REQUEST,
          ErrorCode.VALIDATION_ERROR
        )
      );
      return;
    }

    if (err.code === "LIMIT_FILE_COUNT") {
      next(
        new AppError(
          "Too many files uploaded",
          StatusCodes.BAD_REQUEST,
          ErrorCode.VALIDATION_ERROR
        )
      );
      return;
    }

    next(
      new AppError(
        "File upload error",
        StatusCodes.BAD_REQUEST,
        ErrorCode.VALIDATION_ERROR
      )
    );
    return;
  }

  if (err instanceof AppError) {
    next(err);
    return;
  }

  next(err);
};

export default upload;
