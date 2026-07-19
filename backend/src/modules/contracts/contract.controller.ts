import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { successResponse } from "../../core/responses/api-response";
import { asyncHandler } from "../../core/utils/async-handler";
import contractService from "./contract.service";
import {
  CreateContractInput,
  UpdateContractStatusInput,
} from "./contract.validation";

export const createContract = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const contract = await contractService.createContract(
      req.user!.id,
      req.body as CreateContractInput
    );

    res.status(StatusCodes.CREATED).json(
      successResponse("Contract created successfully", contract)
    );
  }
);

export const getMyContracts = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const contracts = await contractService.getMyContracts(req.user!.id);

    res.status(StatusCodes.OK).json(
      successResponse("Contracts fetched successfully", contracts)
    );
  }
);

export const getContract = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const contract = await contractService.getContract(
      req.user!.id,
      req.params.contractId
    );

    res.status(StatusCodes.OK).json(
      successResponse("Contract fetched successfully", contract)
    );
  }
);

export const updateContractStatus = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const contract = await contractService.updateContractStatus(
      req.user!.id,
      req.params.contractId,
      req.body as UpdateContractStatusInput
    );

    res.status(StatusCodes.OK).json(
      successResponse("Contract status updated successfully", contract)
    );
  }
);
