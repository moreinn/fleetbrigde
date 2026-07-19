import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import dashboardService from "./dashboard.service";

export const getCompanyDashboard = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const dashboard = await dashboardService.getCompanyDashboard(
      req.user!.id,
      req.user!.role
    );

    res.status(StatusCodes.OK).json(
      successResponse("Company dashboard fetched successfully", dashboard)
    );
  }
);

export const getVendorDashboard = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const dashboard = await dashboardService.getVendorDashboard(
      req.user!.id,
      req.user!.role
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vendor dashboard fetched successfully", dashboard)
    );
  }
);

export const getDriverDashboard = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const dashboard = await dashboardService.getDriverDashboard(
      req.user!.id,
      req.user!.role
    );

    res.status(StatusCodes.OK).json(
      successResponse("Driver dashboard fetched successfully", dashboard)
    );
  }
);

export const getAdminDashboard = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const dashboard = await dashboardService.getAdminDashboard(req.user!.role);

    res.status(StatusCodes.OK).json(
      successResponse("Admin dashboard fetched successfully", dashboard)
    );
  }
);
