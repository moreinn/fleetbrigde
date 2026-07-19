import { ApplicationStatus, UserRole, VehicleStatus } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import dashboardRepository from "./dashboard.repository";

class DashboardService {
  private ensureRole(actualRole: UserRole, expectedRole: UserRole) {
    if (actualRole !== expectedRole) {
      throw new AppError(
        "You do not have access to this dashboard",
        StatusCodes.FORBIDDEN,
        ErrorCode.FORBIDDEN
      );
    }
  }

  async getCompanyDashboard(userId: string, role: UserRole) {
    this.ensureRole(role, UserRole.COMPANY);

    const company = await dashboardRepository.getCompanyProfileByUserId(userId);

    if (!company) {
      throw new AppError(
        "Company profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    const [
      totalPosts,
      activePosts,
      expiredPosts,
      totalApplicationsReceived,
      pendingApplications,
      acceptedApplications,
      rejectedApplications,
      recentNotifications,
    ] = await Promise.all([
      dashboardRepository.countCompanyPosts(company.id),
      dashboardRepository.countCompanyActivePosts(company.id),
      dashboardRepository.countCompanyExpiredPosts(company.id),
      dashboardRepository.countApplicationsReceived(company.id),
      dashboardRepository.countApplicationsReceived(
        company.id,
        ApplicationStatus.PENDING
      ),
      dashboardRepository.countApplicationsReceived(
        company.id,
        ApplicationStatus.ACCEPTED
      ),
      dashboardRepository.countApplicationsReceived(
        company.id,
        ApplicationStatus.REJECTED
      ),
      dashboardRepository.getRecentNotifications(userId),
    ]);

    return {
      totalPosts,
      activePosts,
      expiredPosts,
      totalApplicationsReceived,
      pendingApplications,
      acceptedApplications,
      rejectedApplications,
      recentNotifications,
    };
  }

  async getVendorDashboard(userId: string, role: UserRole) {
    this.ensureRole(role, UserRole.VENDOR);

    const vendor = await dashboardRepository.getVendorProfileByUserId(userId);

    if (!vendor) {
      throw new AppError(
        "Vendor profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    const [
      totalVehicles,
      activeVehicles,
      totalApplicationsSent,
      pendingApplications,
      acceptedApplications,
      recentNotifications,
    ] = await Promise.all([
      dashboardRepository.countVendorVehicles(vendor.id),
      dashboardRepository.countVendorVehicles(vendor.id, VehicleStatus.VERIFIED),
      dashboardRepository.countApplicationsSent(userId),
      dashboardRepository.countApplicationsSent(userId, ApplicationStatus.PENDING),
      dashboardRepository.countApplicationsSent(userId, ApplicationStatus.ACCEPTED),
      dashboardRepository.getRecentNotifications(userId),
    ]);

    return {
      totalVehicles,
      activeVehicles,
      totalApplicationsSent,
      pendingApplications,
      acceptedApplications,
      recentNotifications,
    };
  }

  async getDriverDashboard(userId: string, role: UserRole) {
    this.ensureRole(role, UserRole.DRIVER);

    const [
      totalApplicationsSent,
      pendingApplications,
      acceptedApplications,
      rejectedApplications,
      recentNotifications,
    ] = await Promise.all([
      dashboardRepository.countApplicationsSent(userId),
      dashboardRepository.countApplicationsSent(userId, ApplicationStatus.PENDING),
      dashboardRepository.countApplicationsSent(userId, ApplicationStatus.ACCEPTED),
      dashboardRepository.countApplicationsSent(userId, ApplicationStatus.REJECTED),
      dashboardRepository.getRecentNotifications(userId),
    ]);

    return {
      totalApplicationsSent,
      pendingApplications,
      acceptedApplications,
      rejectedApplications,
      recentNotifications,
    };
  }

  async getAdminDashboard(role: UserRole) {
    this.ensureRole(role, UserRole.ADMIN);

    const [
      totalUsers,
      totalCompanies,
      totalVendors,
      totalDrivers,
      totalVehicles,
      totalPosts,
      totalApplications,
      totalNotifications,
    ] = await Promise.all([
      dashboardRepository.countUsers(),
      dashboardRepository.countUsers(UserRole.COMPANY),
      dashboardRepository.countUsers(UserRole.VENDOR),
      dashboardRepository.countUsers(UserRole.DRIVER),
      dashboardRepository.countVehicles(),
      dashboardRepository.countPosts(),
      dashboardRepository.countApplications(),
      dashboardRepository.countNotifications(),
    ]);

    return {
      totalUsers,
      totalCompanies,
      totalVendors,
      totalDrivers,
      totalVehicles,
      totalPosts,
      totalApplications,
      totalNotifications,
    };
  }
}

export default new DashboardService();
