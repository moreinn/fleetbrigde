import { ApplicationStatus } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import contractRepository, {
  ContractRecord,
  CreateContractData,
} from "./contract.repository";
import { ContractStatus } from "./contract.validation";

type CreateContractInput = CreateContractData & {
  applicationId: string;
};

type UpdateContractStatusInput = {
  status: ContractStatus;
};

class ContractService {
  private ensureInvolvedParty(contract: ContractRecord, userId: string) {
    if (
      contract.postOwnerUserId !== userId &&
      contract.applicantUserId !== userId
    ) {
      throw new AppError(
        "You do not have access to this contract",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }
  }

  private ensureContractCanBeUpdated(contract: ContractRecord) {
    if (
      contract.status === ContractStatus.COMPLETED ||
      contract.status === ContractStatus.CANCELLED
    ) {
      throw new AppError(
        "Completed or cancelled contracts cannot be updated",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }
  }

  async createContract(
    ownerUserId: string,
    input: CreateContractInput
  ): Promise<ContractRecord> {
    const application = await contractRepository.findApplicationForContract(
      input.applicationId
    );

    if (!application) {
      throw new AppError(
        "Application not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    if (application.status !== ApplicationStatus.ACCEPTED) {
      throw new AppError(
        "A contract can only be created from an accepted application",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }

    if (application.postOwnerUserId !== ownerUserId) {
      throw new AppError(
        "Only the post owner can create a contract",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    const existingContract = await contractRepository.findByApplicationId(
      input.applicationId
    );

    if (existingContract) {
      throw new AppError(
        "A contract already exists for this application",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }

    return contractRepository.create(input.applicationId, {
      terms: input.terms,
      agreedAmount: input.agreedAmount,
      startDate: input.startDate,
      endDate: input.endDate,
    });
  }

  async getMyContracts(userId: string): Promise<ContractRecord[]> {
    return contractRepository.findMyContracts(userId);
  }

  async getContract(
    userId: string,
    contractId: string
  ): Promise<ContractRecord> {
    const contract = await contractRepository.findById(contractId);

    if (!contract) {
      throw new AppError(
        "Contract not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.ensureInvolvedParty(contract, userId);

    return contract;
  }

  async updateContractStatus(
    userId: string,
    contractId: string,
    input: UpdateContractStatusInput
  ): Promise<ContractRecord> {
    const contract = await contractRepository.findById(contractId);

    if (!contract) {
      throw new AppError(
        "Contract not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.ensureInvolvedParty(contract, userId);
    this.ensureContractCanBeUpdated(contract);

    return contractRepository.updateStatus(contractId, input.status);
  }
}

export default new ContractService();
