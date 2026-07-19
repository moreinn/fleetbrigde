import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { DocumentType } from "@prisma/client";

import vehicleDocumentService, { UploadDocumentInput } from "./vehicle-document.service";
import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import cloudinaryService from "../../core/services/cloudinary.service";

interface UploadedFile {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
}

export const uploadDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { vehicleId } = req.params;
    const { documentType, expiryDate } = req.body;
    const file = (req as Request & { file?: UploadedFile }).file;

    if (!file) {
      res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "No file uploaded",
        error: {
          code: "VALIDATION_ERROR",
          details: null,
        },
      });
      return;
    }

    const cloudinaryResult = await cloudinaryService.uploadImage(file.buffer);

    const documentData: UploadDocumentInput = {
      url: cloudinaryResult.url,
      publicId: cloudinaryResult.publicId,
      mimeType: file.mimetype,
      fileName: file.originalname,
      fileSize: file.size,
    };

    const expiryDateTime = expiryDate ? new Date(expiryDate) : undefined;

    const document = await vehicleDocumentService.uploadDocument(
      req.user!.id,
      vehicleId,
      documentType as DocumentType,
      documentData,
      expiryDateTime
    );

    res.status(StatusCodes.CREATED).json(
      successResponse("Document uploaded successfully", document)
    );
  }
);

export const getVehicleDocuments = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { vehicleId } = req.params;

    const documents = await vehicleDocumentService.getVehicleDocuments(
      req.user!.id,
      vehicleId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle documents fetched successfully", documents)
    );
  }
);

export const getDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { documentId } = req.params;

    const document = await vehicleDocumentService.getDocument(
      req.user!.id,
      documentId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Document fetched successfully", document)
    );
  }
);

export const deleteDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { documentId } = req.params;

    await vehicleDocumentService.deleteDocument(req.user!.id, documentId);

    res.status(StatusCodes.OK).json(
      successResponse("Document deleted successfully", null)
    );
  }
);
