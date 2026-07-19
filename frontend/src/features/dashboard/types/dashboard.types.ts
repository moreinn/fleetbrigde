export interface CompanyDashboard {
  totalPosts: number;
  activePosts: number;
  expiredPosts: number;

  totalApplicationsReceived: number;
  pendingApplications: number;
  acceptedApplications: number;
  rejectedApplications: number;

  recentNotifications: unknown[];
}

export interface VendorDashboard {
  totalVehicles: number;
  activeVehicles: number;

  totalApplicationsSent: number;
  pendingApplications: number;
  acceptedApplications: number;

  recentNotifications: unknown[];
}

export interface DriverDashboard {
  totalApplicationsSent: number;
  pendingApplications: number;
  acceptedApplications: number;
  rejectedApplications: number;

  recentNotifications: unknown[];
}

export interface AdminDashboard {
  totalUsers: number;
  totalCompanies: number;
  totalVendors: number;
  totalDrivers: number;
  totalVehicles: number;
  totalPosts: number;
  totalApplications: number;
  totalNotifications: number;
}