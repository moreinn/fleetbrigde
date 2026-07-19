import { VehicleDocument, DocumentType } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { prisma } from "../../database/prisma.client";
import { AppError } from "../../core/errors/AppError";
import { ErrorCode } from "../../core/constants/error-codes.constant";
import vehicleRepository from "./vehicle.repository";
import vehicleDocumentRepository from "./vehicle-document.repository";
import cloudinaryService from "../../core/services/cloudinary.service";

export interface UploadDocumentInput {
  url: string;
  publicId: string;
  mimeType: string;
  fileName?: string;
  fileSize?: number;
}

class VehicleDocumentService {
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

  async uploadDocument(
    userId: string,
    vehicleId: string,
    documentType: DocumentType,
    documentData: UploadDocumentInput,
    expiryDate?: Date
  ): Promise<VehicleDocument> {
    const vendor = await this.getVendor(userId);
    await this.verifyVehicleOwnership(vehicleId, vendor.id);

    const document = await vehicleDocumentRepository.create(vehicleId, {
      type: documentType,
      fileUrl: documentData.url,
      publicId: documentData.publicId,
      mimeType: documentData.mimeType,
      fileName: documentData.fileName,
      fileSize: documentData.fileSize,
      expiryDate,
      status: "PENDING",
    });

    return document;
  }

  async getVehicleDocuments(userId: string, vehicleId: string): Promise<VehicleDocument[]> {
    const vendor = await this.getVendor(userId);
    await this.verifyVehicleOwnership(vehicleId, vendor.id);

    return vehicleDocumentRepository.findAllByVehicleId(vehicleId);
  }

  async getDocument(userId: string, documentId: string): Promise<VehicleDocument> {
    const vendor = await this.getVendor(userId);

    const document = await vehicleDocumentRepository.findById(documentId);

    if (!document) {
      throw new AppError(
        "Document not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    await this.verifyVehicleOwnership(document.vehicleId, vendor.id);

    return document;
  }

  async deleteDocument(userId: string, documentId: string): Promise<VehicleDocument> {
    const vendor = await this.getVendor(userId);

    const document = await vehicleDocumentRepository.findById(documentId);

    if (!document) {
      throw new AppError(
        "Document not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    await this.verifyVehicleOwnership(document.vehicleId, vendor.id);

    if (document.publicId) {
      await cloudinaryService.deleteImage(document.publicId);
    }

    return vehicleDocumentRepository.delete(documentId);
  }
}

export default new VehicleDocumentService();
