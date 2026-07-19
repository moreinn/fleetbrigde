import {
  DocumentStatus,
  Prisma,
  UserRole,
  UserStatus,
  VerificationStatus,
} from "@prisma/client";

import { prisma } from "../../database/prisma.client";

interface PaginationOptions {
  limit: number;
  offset: number;
}

class AdminRepository {
  async countUsers(role?: UserRole): Promise<number> {
    return prisma.user.count({
      where: {
        deletedAt: null,
        ...(role ? { role } : {}),
      },
    });
  }

  async countCompanies(): Promise<number> {
    return prisma.companyProfile.count({
      where: {
        deletedAt: null,
      },
    });
  }

  async countVendors(): Promise<number> {
    return prisma.vendorProfile.count({
      where: {
        deletedAt: null,
      },
    });
  }

  async countDrivers(): Promise<number> {
    return prisma.driverProfile.count({
      where: {
        deletedAt: null,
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

  async countPendingUserDocuments(): Promise<number> {
    return prisma.document.count({
      where: {
        status: DocumentStatus.PENDING,
        deletedAt: null,
      },
    });
  }

  async countPendingVehicleDocuments(): Promise<number> {
    return prisma.vehicleDocument.count({
      where: {
        status: DocumentStatus.PENDING,
        deletedAt: null,
      },
    });
  }

  async findUsers(pagination: PaginationOptions) {
    const where: Prisma.UserWhereInput = {
      deletedAt: null,
    };

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          email: true,
          phone: true,
          name: true,
          firstName: true,
          lastName: true,
          role: true,
          status: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.user.count({ where }),
    ]);

    return this.paginate(users, total, pagination);
  }

  async findCompanies() {
    return prisma.companyProfile.findMany({
      where: {
        deletedAt: null,
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findVendors() {
    return prisma.vendorProfile.findMany({
      where: {
        deletedAt: null,
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findDrivers() {
    return prisma.driverProfile.findMany({
      where: {
        deletedAt: null,
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findUserById(userId: string) {
    return prisma.user.findFirst({
      where: {
        id: userId,
        deletedAt: null,
      },
    });
  }

  async updateUserStatus(userId: string, status: UserStatus) {
    return prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        status,
      },
    });
  }

  async findCompanyById(companyId: string) {
    return prisma.companyProfile.findFirst({
      where: {
        id: companyId,
        deletedAt: null,
      },
    });
  }

  async verifyCompany(companyId: string) {
    return prisma.companyProfile.update({
      where: {
        id: companyId,
      },
      data: {
        verificationStatus: VerificationStatus.APPROVED,
        verifiedAt: new Date(),
        rejectedReason: null,
      },
    });
  }

  async findVendorById(vendorId: string) {
    return prisma.vendorProfile.findFirst({
      where: {
        id: vendorId,
        deletedAt: null,
      },
    });
  }

  async verifyVendor(vendorId: string) {
    return prisma.vendorProfile.update({
      where: {
        id: vendorId,
      },
      data: {
        verificationStatus: VerificationStatus.APPROVED,
        verifiedAt: new Date(),
        rejectedReason: null,
      },
    });
  }

  async findDriverById(driverId: string) {
    return prisma.driverProfile.findFirst({
      where: {
        id: driverId,
        deletedAt: null,
      },
    });
  }

  async verifyDriver(driverId: string) {
    return prisma.driverProfile.update({
      where: {
        id: driverId,
      },
      data: {
        verificationStatus: VerificationStatus.APPROVED,
        verifiedAt: new Date(),
        rejectedReason: null,
      },
    });
  }

  async findPendingUserDocuments() {
    return prisma.document.findMany({
      where: {
        status: DocumentStatus.PENDING,
        deletedAt: null,
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findPendingVehicleDocuments() {
    return prisma.vehicleDocument.findMany({
      where: {
        status: DocumentStatus.PENDING,
        deletedAt: null,
      },
      include: {
        vehicle: {
          include: {
            owner: {
              include: {
                user: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findUserDocumentById(documentId: string) {
    return prisma.document.findFirst({
      where: {
        id: documentId,
        deletedAt: null,
      },
    });
  }

  async approveUserDocument(documentId: string, adminUserId: string) {
    return prisma.document.update({
      where: {
        id: documentId,
      },
      data: {
        status: DocumentStatus.APPROVED,
        reviewedById: adminUserId,
        reviewedAt: new Date(),
        rejectionReason: null,
      },
    });
  }

  async rejectUserDocument(
    documentId: string,
    adminUserId: string,
    rejectionReason?: string
  ) {
    return prisma.document.update({
      where: {
        id: documentId,
      },
      data: {
        status: DocumentStatus.REJECTED,
        reviewedById: adminUserId,
        reviewedAt: new Date(),
        rejectionReason,
      },
    });
  }

  async findVehicleDocumentById(documentId: string) {
    return prisma.vehicleDocument.findFirst({
      where: {
        id: documentId,
        deletedAt: null,
      },
    });
  }

  async approveVehicleDocument(documentId: string, adminUserId: string) {
    return prisma.vehicleDocument.update({
      where: {
        id: documentId,
      },
      data: {
        status: DocumentStatus.APPROVED,
        reviewedById: adminUserId,
        reviewedAt: new Date(),
        rejectionReason: null,
      },
    });
  }

  async rejectVehicleDocument(
    documentId: string,
    adminUserId: string,
    rejectionReason?: string
  ) {
    return prisma.vehicleDocument.update({
      where: {
        id: documentId,
      },
      data: {
        status: DocumentStatus.REJECTED,
        reviewedById: adminUserId,
        reviewedAt: new Date(),
        rejectionReason,
      },
    });
  }

  private paginate<T>(items: T[], total: number, pagination: PaginationOptions) {
    return {
      items,
      total,
      page: Math.floor(pagination.offset / pagination.limit) + 1,
      limit: pagination.limit,
      totalPages: Math.ceil(total / pagination.limit),
    };
  }
}

export default new AdminRepository();
