import { ApplicationStatus, PostStatus, UserRole, VehicleStatus } from "@prisma/client";

import { prisma } from "../../database/prisma.client";

class DashboardRepository {
  async getCompanyProfileByUserId(userId: string) {
    return prisma.companyProfile.findFirst({
      where: {
        userId,
        deletedAt: null,
      },
    });
  }

  async getVendorProfileByUserId(userId: string) {
    return prisma.vendorProfile.findFirst({
      where: {
        userId,
        deletedAt: null,
      },
    });
  }

  async countCompanyPosts(companyId: string): Promise<number> {
    return prisma.post.count({
      where: {
        companyId,
        deletedAt: null,
      },
    });
  }

  async countCompanyActivePosts(companyId: string): Promise<number> {
    return prisma.post.count({
      where: {
        companyId,
        status: PostStatus.ACTIVE,
        deletedAt: null,
        OR: [
          { expiryDate: null },
          { expiryDate: { gt: new Date() } },
        ],
      },
    });
  }

  async countCompanyExpiredPosts(companyId: string): Promise<number> {
    return prisma.post.count({
      where: {
        companyId,
        deletedAt: null,
        expiryDate: {
          lt: new Date(),
        },
      },
    });
  }

  async countApplicationsReceived(
    companyId: string,
    status?: ApplicationStatus
  ): Promise<number> {
    return prisma.application.count({
      where: {
        deletedAt: null,
        ...(status ? { status } : {}),
        post: {
          companyId,
          deletedAt: null,
        },
      },
    });
  }

  async countVendorVehicles(
    vendorId: string,
    status?: VehicleStatus
  ): Promise<number> {
    return prisma.vehicle.count({
      where: {
        ownerId: vendorId,
        deletedAt: null,
        ...(status ? { status } : {}),
      },
    });
  }

  async countApplicationsSent(
    userId: string,
    status?: ApplicationStatus
  ): Promise<number> {
    return prisma.application.count({
      where: {
        applicantUserId: userId,
        deletedAt: null,
        ...(status ? { status } : {}),
      },
    });
  }

  async getRecentNotifications(userId: string) {
    return prisma.notification.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
    });
  }

  async countUsers(role?: UserRole): Promise<number> {
    return prisma.user.count({
      where: {
        deletedAt: null,
        ...(role ? { role } : {}),
      },
    });
  }

  async countVehicles(): Promise<number> {
    return prisma.vehicle.count({
      where: {
        deletedAt: null,
      },
    });
  }

  async countPosts(): Promise<number> {
    return prisma.post.count({
      where: {
        deletedAt: null,
      },
    });
  }

  async countApplications(): Promise<number> {
    return prisma.application.count({
      where: {
        deletedAt: null,
      },
    });
  }

  async countNotifications(): Promise<number> {
    return prisma.notification.count({
      where: {
        deletedAt: null,
      },
    });
  }
}

export default new DashboardRepository();
