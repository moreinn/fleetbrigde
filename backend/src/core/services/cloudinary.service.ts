import { v2 as cloudinary } from "cloudinary";
import { Readable } from "stream";
import { StatusCodes } from "http-status-codes";

import { AppError } from "../../core/errors/AppError";
import { ErrorCode } from "../../core/constants/error-codes.constant";
import "./../../config/cloudinary.config";

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
}

class CloudinaryService {
  async uploadImage(buffer: Buffer): Promise<CloudinaryUploadResult> {
    try {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "fleetbridge/vehicles",
          },
          (error, result) => {
            if (error) {
              reject(error);
              return;
            }

            if (!result) {
              reject(new Error("Upload result is empty"));
              return;
            }

            resolve({
              url: result.secure_url,
              publicId: result.public_id,
            });
          }
        );

        const stream = Readable.from(buffer);
        stream.pipe(uploadStream);
      });
    } catch {
      throw new AppError(
        "Failed to upload image",
        StatusCodes.INTERNAL_SERVER_ERROR,
        ErrorCode.INTERNAL_SERVER_ERROR
      );
    }
  }

  async uploadMultipleImages(
    buffers: Buffer[]
  ): Promise<CloudinaryUploadResult[]> {
    const uploadPromises = buffers.map((buffer) => this.uploadImage(buffer));

    try {
      return await Promise.all(uploadPromises);
    } catch {
      throw new AppError(
        "Failed to upload images",
        StatusCodes.INTERNAL_SERVER_ERROR,
        ErrorCode.INTERNAL_SERVER_ERROR
      );
    }
  }

  async deleteImage(publicId: string): Promise<void> {
    try {
      const result = await cloudinary.uploader.destroy(publicId);

      // Ignore "not found" responses, they are not considered errors
      if (result.result === "ok" || result.result === "not found") {
        return;
      }

      throw new AppError(
        "Failed to delete image",
        StatusCodes.INTERNAL_SERVER_ERROR,
        ErrorCode.INTERNAL_SERVER_ERROR
      );
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError(
        "Failed to delete image",
        StatusCodes.INTERNAL_SERVER_ERROR,
        ErrorCode.INTERNAL_SERVER_ERROR
      );
    }
  }
}

export default new CloudinaryService();
