import { ApplicationStatus, Prisma } from "@prisma/client";

import { prisma } from "../../database/prisma.client";

const applicationInclude = {
  post: {
    include: {
      company: true,
    },
  },
  applicantUser: true,
  vehicle: true,
} satisfies Prisma.ApplicationInclude;

interface PaginationOptions {
  limit: number;
  offset: number;
}

class ApplicationRepository {
  async findPostById(postId: string) {
    return prisma.post.findFirst({
      where: {
        id: postId,
        deletedAt: null,
      },
      include: {
        company: true,
      },
    });
  }

  async findById(applicationId: string) {
    return prisma.application.findFirst({
      where: {
        id: applicationId,
        deletedAt: null,
      },
      include: applicationInclude,
    });
  }

  async findByPostAndApplicant(postId: string, applicantUserId: string) {
    return prisma.application.findUnique({
      where: {
        postId_applicantUserId: {
          postId,
          applicantUserId,
        },
      },
      include: applicationInclude,
    });
  }

  async findVehicleByIdAndOwnerUserId(vehicleId: string, ownerUserId: string) {
    return prisma.vehicle.findFirst({
      where: {
        id: vehicleId,
        deletedAt: null,
        owner: {
          userId: ownerUserId,
          deletedAt: null,
        },
      },
    });
  }

  async create(
    postId: string,
    applicantUserId: string,
    data: {
      message?: string;
      proposedBudget?: number;
      vehicleId?: string;
    }
  ) {
    return prisma.application.create({
      data: {
        post: {
          connect: {
            id: postId,
          },
        },
        applicantUser: {
          connect: {
            id: applicantUserId,
          },
        },
        ...(data.vehicleId
          ? {
              vehicle: {
                connect: {
                  id: data.vehicleId,
                },
              },
            }
          : {}),
        message: data.message,
        proposedBudget: data.proposedBudget,
      },
      include: applicationInclude,
    });
  }

  async findByPostId(postId: string, pagination: PaginationOptions) {
    const where: Prisma.ApplicationWhereInput = {
      postId,
      deletedAt: null,
    };

    const [applications, total] = await Promise.all([
      prisma.application.findMany({
        where,
        include: applicationInclude,
        orderBy: {
          createdAt: "desc",
        },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.application.count({ where }),
    ]);

    return {
      applications,
      total,
      page: Math.floor(pagination.offset / pagination.limit) + 1,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }

  async findByApplicantUserId(
    applicantUserId: string,
    pagination: PaginationOptions
  ) {
    const where: Prisma.ApplicationWhereInput = {
      applicantUserId,
      deletedAt: null,
    };

    const [applications, total] = await Promise.all([
      prisma.application.findMany({
        where,
        include: applicationInclude,
        orderBy: {
          createdAt: "desc",
        },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.application.count({ where }),
    ]);

    return {
      applications,
      total,
      page: Math.floor(pagination.offset / pagination.limit) + 1,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }

  async updateStatus(applicationId: string, status: ApplicationStatus) {
    return prisma.application.update({
      where: {
        id: applicationId,
      },
      data: {
        status,
        respondedAt:
          status === ApplicationStatus.ACCEPTED ||
          status === ApplicationStatus.REJECTED
            ? new Date()
            : undefined,
      },
      include: applicationInclude,
    });
  }
}

export default new ApplicationRepository();
