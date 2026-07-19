import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import vehicleService from "./vehicle.service";
import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";

export const createVehicle = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vehicle = await vehicleService.create(
      req.user!.id,
      req.body
    );

    res.status(StatusCodes.CREATED).json(
      successResponse("Vehicle created successfully", vehicle)
    );
  }
);

export const getVehicles = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vehicles = await vehicleService.getVehicles(
      req.user!.id
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicles fetched successfully", vehicles)
    );
  }
);

export const getVehicle = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vehicle = await vehicleService.getVehicle(
      req.user!.id,
      req.params.id
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle fetched successfully", vehicle)
    );
  }
);

export const updateVehicle = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const vehicle = await vehicleService.updateVehicle(
      req.user!.id,
      req.params.id,
      req.body
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle updated successfully", vehicle)
    );
  }
);

export const deleteVehicle = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    await vehicleService.deleteVehicle(
      req.user!.id,
      req.params.id
    );

    res.status(StatusCodes.OK).json(
      successResponse("Vehicle deleted successfully", null)
    );
  }
);