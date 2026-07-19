import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import driverService from "./driver.service";
import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";

export const getDriverProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const driver = await driverService.getProfile(req.user!.id);

    res.status(StatusCodes.OK).json(
      successResponse("Driver profile fetched successfully", driver)
    );
  }
);

export const updateDriverProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const driver = await driverService.updateProfile(
      req.user!.id,
      req.body
    );

    res.status(StatusCodes.OK).json(
      successResponse("Driver profile updated successfully", driver)
    );
  }
);