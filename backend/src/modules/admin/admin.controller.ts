import { UserStatus } from "@prisma/client";
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import adminService from "./admin.service";

export const getDashboard = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const dashboard = await adminService.getDashboard();

    res.status(StatusCodes.OK).json(
      successResponse("Admin dashboard fetched successfully", dashboard)
    );
  }
);

export const listUsers = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const limit = Number(req.query.limit ?? 20);
    const offset = Number(req.query.offset ?? 0);
    const users = await adminService.listUsers(limit, offset);

    res.status(StatusCodes.OK).json(
      successResponse("Users fetched successfully", users)
    );
  }
);

export const listCompanies = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const companies = await adminService.listCompanies();

    res.status(StatusCodes.OK).json(
      successResponse("Companies fetched successfully", companies)
    );
  }
);

export const listVendors = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const vendors = await adminService.listVendors();

    res.status(StatusCodes.OK).json(
      successResponse("Vendors fetched successfully", vendors)
    );
  }
);

export const listDrivers = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const drivers = await adminService.listDrivers();

    res.status(StatusCodes.OK).json(
      successResponse("Drivers fetched successfully", drivers)
    );
  }
);

export const updateUserStatus = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const user = await adminService.updateUserStatus(
      req.params.userId,
      req.body.status as UserStatus
    );

    res.status(StatusCodes.OK).json(
      successResponse("User status updated successfully", user)
    );
  }
);

export const verifyCompany = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const company = await adminService.verifyCompany(req.params.companyId);

    res.status(StatusCodes.OK).json(
      successResponse("Company verified successfully", company)
    );
  }
);

export const verifyVendor = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vendor = await adminService.verifyVendor(req.params.vendorId);

    res.status(StatusCodes.OK).json(
      successResponse("Vendor verified successfully", vendor)
    );
  }
);

export const verifyDriver = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const driver = await adminService.verifyDriver(req.params.driverId);

    res.status(StatusCodes.OK).json(
      successResponse("Driver verified successfully", driver)
    );
  }
);

export const getPendingUserDocuments = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const documents = await adminService.getPendingUserDocuments();

    res.status(StatusCodes.OK).json(
      successResponse("Pending user documents fetched successfully", documents)
    );
  }
);

export const getPendingVehicleDocuments = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const documents = await adminService.getPendingVehicleDocuments();

    res.status(StatusCodes.OK).json(
      successResponse("Pending vehicle documents fetched successfully", documents)
    );
  }
);

export const approveDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const document = await adminService.approveUserDocument(
      req.user!.id,
      req.params.documentId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Document approved successfully", document)
    );
  }
);

export const rejectDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const document = await adminService.rejectUserDocument(
      req.user!.id,
      req.params.documentId,
      req.body.rejectionReason
    );

    res.status(StatusCodes.OK).json(
      successResponse("Document rejected successfully", document)
    );
  }
);

export const approveVehicleDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const document = await adminService.approveVehicleDocument(
      req.user!.id,
      req.params.documentId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle document approved successfully", document)
    );
  }
);

export const rejectVehicleDocument = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const document = await adminService.rejectVehicleDocument(
      req.user!.id,
      req.params.documentId,
      req.body.rejectionReason
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle document rejected successfully", document)
    );
  }
);
