import { Application, ApplicationStatus, PostType, UserRole } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import applicationRepository from "./application.repository";

interface CreateApplicationInput {
  message?: string;
  proposedBudget?: number;
  vehicleId?: string;
}

interface UpdateApplicationStatusInput {
  status: ApplicationStatus;
}

class ApplicationService {
  private validateApplicantRole(userRole: UserRole, postType: PostType) {
    const expectedRoleByPostType: Record<PostType, UserRole> = {
      [PostType.NEED_DRIVER]: UserRole.DRIVER,
      [PostType.NEED_VEHICLE]: UserRole.VENDOR,
      [PostType.DRIVER_AVAILABLE]: UserRole.COMPANY,
      [PostType.VEHICLE_AVAILABLE]: UserRole.COMPANY,
    };

    const expectedRole = expectedRoleByPostType[postType];

    if (userRole !== expectedRole) {
      throw new AppError(
        `Only ${expectedRole.toLowerCase()} users can apply to this post`,
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }
  }

  private ensureApplicationIsPending(status: ApplicationStatus) {
    if (status !== ApplicationStatus.PENDING) {
      throw new AppError(
        "Only pending applications can be updated",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }
  }

  async createApplication(
    applicantUserId: string,
    applicantRole: UserRole,
    postId: string,
    input: CreateApplicationInput
  ): Promise<Application> {
    const post = await applicationRepository.findPostById(postId);

    if (!post) {
      throw new AppError(
        "Post not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.validateApplicantRole(applicantRole, post.type);

    if (post.expiryDate && post.expiryDate < new Date()) {
      throw new AppError(
        "Cannot apply to an expired post",
        StatusCodes.GONE,
        ErrorCode.NOT_FOUND
      );
    }

    if (post.company.userId === applicantUserId) {
      throw new AppError(
        "You cannot apply to your own post",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    const existingApplication =
      await applicationRepository.findByPostAndApplicant(
        postId,
        applicantUserId
      );

    if (existingApplication) {
      throw new AppError(
        "You have already applied to this post",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }

    if (input.vehicleId) {
      if (applicantRole !== UserRole.VENDOR) {
        throw new AppError(
          "Only vendors can attach a vehicle to an application",
          StatusCodes.FORBIDDEN,
          ErrorCode.FORBIDDEN
        );
      }

      const vehicle = await applicationRepository.findVehicleByIdAndOwnerUserId(
        input.vehicleId,
        applicantUserId
      );

      if (!vehicle) {
        throw new AppError(
          "Vehicle not found",
          StatusCodes.NOT_FOUND,
          ErrorCode.NOT_FOUND
        );
      }
    }

    return applicationRepository.create(postId, applicantUserId, input);
  }

  async getPostApplications(
    ownerUserId: string,
    postId: string,
    limit: number = 20,
    offset: number = 0
  ) {
    const post = await applicationRepository.findPostById(postId);

    if (!post) {
      throw new AppError(
        "Post not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    if (post.company.userId !== ownerUserId) {
      throw new AppError(
        "You can only view applications for your own posts",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    return applicationRepository.findByPostId(postId, { limit, offset });
  }

  async getMyApplications(
    applicantUserId: string,
    limit: number = 20,
    offset: number = 0
  ) {
    return applicationRepository.findByApplicantUserId(applicantUserId, {
      limit,
      offset,
    });
  }

  async updateApplicationStatus(
    ownerUserId: string,
    applicationId: string,
    input: UpdateApplicationStatusInput
  ): Promise<Application> {
    const application = await applicationRepository.findById(applicationId);

    if (!application) {
      throw new AppError(
        "Application not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    if (application.post.company.userId !== ownerUserId) {
      throw new AppError(
        "You can only update applications for your own posts",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    this.ensureApplicationIsPending(application.status);

    return applicationRepository.updateStatus(applicationId, input.status);
  }

  async withdrawApplication(
    applicantUserId: string,
    applicationId: string
  ): Promise<Application> {
    const application = await applicationRepository.findById(applicationId);

    if (!application) {
      throw new AppError(
        "Application not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    if (application.applicantUserId !== applicantUserId) {
      throw new AppError(
        "You can only withdraw your own applications",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    this.ensureApplicationIsPending(application.status);

    return applicationRepository.updateStatus(
      applicationId,
      ApplicationStatus.WITHDRAWN
    );
  }
}

export default new ApplicationService();
