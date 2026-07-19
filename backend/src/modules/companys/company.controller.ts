import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import companyService from "./company.service";
import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";

export const getCompanyProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const company = await companyService.getProfile(req.user!.id);

    res.status(StatusCodes.OK).json(
      successResponse("Company profile fetched successfully", company)
    );
  }
);

export const updateCompanyProfile = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const company = await companyService.updateProfile(
      req.user!.id,
      req.body
    );

    res.status(StatusCodes.OK).json(
      successResponse("Company profile updated successfully", company)
    );
  }
);