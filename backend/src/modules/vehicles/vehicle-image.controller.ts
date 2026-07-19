import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import vehicleImageService, { UploadImageInput } from "./vehicle-image.service";
import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import cloudinaryService from "../../core/services/cloudinary.service";

interface UploadedFile {
  buffer: Buffer;
  originalname: string;
}

export const uploadImages = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { vehicleId } = req.params;
    const { altText } = req.body;
    const files = (req as Request & { files?: UploadedFile[] }).files;

    if (!files || files.length === 0) {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "No files uploaded",
        error: {
          code: "VALIDATION_ERROR",
          details: null,
        },
      });
      return;
    }

    const cloudinaryResults = await cloudinaryService.uploadMultipleImages(
      files.map((f) => f.buffer)
    );

    const images: UploadImageInput[] = cloudinaryResults.map(
      (result, index) => ({
        url: result.url,
        publicId: result.publicId,
        altText: altText || files[index]?.originalname,
      })
    );

    const uploadedImages = await vehicleImageService.uploadImages(
      req.user!.id,
      vehicleId,
      images
    );

    res.status(StatusCodes.CREATED).json(
      successResponse("Images uploaded successfully", uploadedImages)
    );
  }
);

export const getVehicleImages = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { vehicleId } = req.params;

    const images = await vehicleImageService.getVehicleImages(
      req.user!.id,
      vehicleId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle images fetched successfully", images)
    );
  }
);

export const deleteImage = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { imageId } = req.params;

    await vehicleImageService.deleteImage(req.user!.id, imageId);

    res.status(StatusCodes.OK).json(
      successResponse("Image deleted successfully", null)
    );
  }
);
