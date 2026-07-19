import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import applicationService from "./application.service";
import {
  CreateApplicationInput,
  GetApplicationsQuery,
  UpdateApplicationStatusInput,
} from "./application.validation";

export const createApplication = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const input = req.body as CreateApplicationInput;

    const application = await applicationService.createApplication(
      req.user!.id,
      req.user!.role,
      req.params.postId,
      input
    );

    res.status(StatusCodes.CREATED).json(
      successResponse("Application submitted successfully", application)
    );
  }
);

export const getPostApplications = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { limit, offset } = req.query as unknown as GetApplicationsQuery;

    const applications = await applicationService.getPostApplications(
      req.user!.id,
      req.params.postId,
      limit,
      offset
    );

    res.status(StatusCodes.OK).json(
      successResponse("Post applications fetched successfully", applications)
    );
  }
);

export const getMyApplications = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { limit, offset } = req.query as unknown as GetApplicationsQuery;

    const applications = await applicationService.getMyApplications(
      req.user!.id,
      limit,
      offset
    );

    res.status(StatusCodes.OK).json(
      successResponse("Applications fetched successfully", applications)
    );
  }
);

export const updateApplicationStatus = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const input = req.body as UpdateApplicationStatusInput;

    const application = await applicationService.updateApplicationStatus(
      req.user!.id,
      req.params.applicationId,
      input
    );

    res.status(StatusCodes.OK).json(
      successResponse("Application status updated successfully", application)
    );
  }
);

export const withdrawApplication = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const application = await applicationService.withdrawApplication(
      req.user!.id,
      req.params.applicationId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Application withdrawn successfully", application)
    );
  }
);
