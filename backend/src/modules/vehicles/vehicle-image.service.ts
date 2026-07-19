import { VehicleImage } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { prisma } from "../../database/prisma.client";
import { AppError } from "../../core/errors/AppError";
import { ErrorCode } from "../../core/constants/error-codes.constant";
import vehicleRepository from "./vehicle.repository";
import vehicleImageRepository from "./vehicle-image.repository";
import cloudinaryService from "../../core/services/cloudinary.service";

export interface UploadImageInput {
  url: string;
  publicId: string;
  altText?: string;
}

class VehicleImageService {
  private async getVendor(userId: string) {
    const vendor = await prisma.vendorProfile.findUnique({
      where: {
        userId,
      },
    });

    if (!vendor) {
      throw new AppError(
        "Vendor profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return vendor;
  }

  private async verifyVehicleOwnership(vehicleId: string, vendorId: string) {
    const vehicle = await vehicleRepository.findByIdAndOwner(vehicleId, vendorId);

    if (!vehicle) {
      throw new AppError(
        "Vehicle not found or does not belong to this vendor",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    return vehicle;
  }

  async uploadImages(
    userId: string,
    vehicleId: string,
    images: UploadImageInput[]
  ): Promise<VehicleImage[]> {
    if (!images || images.length === 0) {
      throw new AppError(
        "At least one image is required",
        StatusCodes.FORBIDDEN,
        ErrorCode.VALIDATION_ERROR
      );
    }

    const vendor = await this.getVendor(userId);
    await this.verifyVehicleOwnership(vehicleId, vendor.id);

    const createdImages: VehicleImage[] = [];

    for (const image of images) {
      const created = await vehicleImageRepository.create(vehicleId, {
        url: image.url,
        publicId: image.publicId,
        altText: image.altText,
      });
      createdImages.push(created);
    }

    return createdImages;
  }

  async getVehicleImages(userId: string, vehicleId: string): Promise<VehicleImage[]> {
    const vendor = await this.getVendor(userId);
    await this.verifyVehicleOwnership(vehicleId, vendor.id);

    return vehicleImageRepository.findAllByVehicleId(vehicleId);
  }

  async deleteImage(userId: string, imageId: string): Promise<VehicleImage> {
    const vendor = await this.getVendor(userId);

    const image = await vehicleImageRepository.findById(imageId);

    if (!image) {
      throw new AppError(
        "Image not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    await this.verifyVehicleOwnership(image.vehicleId, vendor.id);

    if (image.publicId) {
      await cloudinaryService.deleteImage(image.publicId);
    }

    return vehicleImageRepository.delete(imageId);
  }
}

export default new VehicleImageService();
