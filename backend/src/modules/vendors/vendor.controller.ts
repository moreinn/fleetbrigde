import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import vendorService from "./vendor.service";
import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";

export const getVendorProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vendor = await vendorService.getProfile(req.user!.id);

    res.status(StatusCodes.OK).json(
      successResponse("Vendor profile fetched successfully", vendor)
    );
  }
);

export const updateVendorProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vendor = await vendorService.updateProfile(
      req.user!.id,
      req.body
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vendor profile updated successfully", vendor)
    );
  }
);