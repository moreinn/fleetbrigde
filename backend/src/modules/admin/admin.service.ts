import { DocumentStatus, UserRole, UserStatus } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import adminRepository from "./admin.repository";

class AdminService {
  async getDashboard() {
    const [
      totalUsers,
      totalCompanies,
      totalVendors,
      totalDrivers,
      totalVehicles,
      totalPosts,
      totalApplications,
      pendingUserDocuments,
      pendingVehicleDocuments,
    ] = await Promise.all([
      adminRepository.countUsers(),
      adminRepository.countCompanies(),
      adminRepository.countVendors(),
      adminRepository.countDrivers(),
      adminRepository.countVehicles(),
      adminRepository.countPosts(),
      adminRepository.countApplications(),
      adminRepository.countPendingUserDocuments(),
      adminRepository.countPendingVehicleDocuments(),
    ]);

    return {
      totalUsers,
      totalCompanies,
      totalVendors,
      totalDrivers,
      totalVehicles,
      totalPosts,
      totalApplications,
      pendingUserDocuments,
      pendingVehicleDocuments,
    };
  }

  async listUsers(limit: number = 20, offset: number = 0) {
    return adminRepository.findUsers({ limit, offset });
  }

  async listCompanies() {
    return adminRepository.findCompanies();
  }

  async listVendors() {
    return adminRepository.findVendors();
  }

  async listDrivers() {
    return adminRepository.findDrivers();
  }

  async updateUserStatus(userId: string, status: UserStatus) {
    if (status !== UserStatus.ACTIVE && status !== UserStatus.SUSPENDED) {
      throw new AppError(
        "User status must be ACTIVE or SUSPENDED",
        StatusCodes.BAD_REQUEST,
        ErrorCode.VALIDATION_ERROR
      );
    }

    const user = await adminRepository.findUserById(userId);

    if (!user) {
      throw new AppError(
        "User not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    if (user.role === UserRole.ADMIN) {
      throw new AppError(
        "Admin users cannot be suspended from this endpoint",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }

    return adminRepository.updateUserStatus(userId, status);
  }

  async verifyCompany(companyId: string) {
    const company = await adminRepository.findCompanyById(companyId);

    if (!company) {
      throw new AppError(
        "Company not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return adminRepository.verifyCompany(companyId);
  }

  async verifyVendor(vendorId: string) {
    const vendor = await adminRepository.findVendorById(vendorId);

    if (!vendor) {
      throw new AppError(
        "Vendor not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return adminRepository.verifyVendor(vendorId);
  }

  async verifyDriver(driverId: string) {
    const driver = await adminRepository.findDriverById(driverId);

    if (!driver) {
      throw new AppError(
        "Driver not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return adminRepository.verifyDriver(driverId);
  }

  async getPendingUserDocuments() {
    return adminRepository.findPendingUserDocuments();
  }

  async getPendingVehicleDocuments() {
    return adminRepository.findPendingVehicleDocuments();
  }

  async approveUserDocument(adminUserId: string, documentId: string) {
    const document = await adminRepository.findUserDocumentById(documentId);

    if (!document) {
      throw new AppError(
        "Document not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.ensureDocumentIsPending(document.status);

    return adminRepository.approveUserDocument(documentId, adminUserId);
  }

  async rejectUserDocument(
    adminUserId: string,
    documentId: string,
    rejectionReason?: string
  ) {
    const document = await adminRepository.findUserDocumentById(documentId);

    if (!document) {
      throw new AppError(
        "Document not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.ensureDocumentIsPending(document.status);

    return adminRepository.rejectUserDocument(
      documentId,
      adminUserId,
      rejectionReason
    );
  }

  async approveVehicleDocument(adminUserId: string, documentId: string) {
    const document = await adminRepository.findVehicleDocumentById(documentId);

    if (!document) {
      throw new AppError(
        "Vehicle document not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.ensureDocumentIsPending(document.status);

    return adminRepository.approveVehicleDocument(documentId, adminUserId);
  }

  async rejectVehicleDocument(
    adminUserId: string,
    documentId: string,
    rejectionReason?: string
  ) {
    const document = await adminRepository.findVehicleDocumentById(documentId);

    if (!document) {
      throw new AppError(
        "Vehicle document not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    this.ensureDocumentIsPending(document.status);

    return adminRepository.rejectVehicleDocument(
      documentId,
      adminUserId,
      rejectionReason
    );
  }

  private ensureDocumentIsPending(status: DocumentStatus) {
    if (status !== DocumentStatus.PENDING) {
      throw new AppError(
        "Only pending documents can be reviewed",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }
  }
}

export default new AdminService();
