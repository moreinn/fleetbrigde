import { User, VerificationStatus } from "@prisma/client";

import { UserDto } from "./auth.types";

type UserWithProfiles = User & {
  companyProfile?: { verificationStatus: VerificationStatus } | null;
  vendorProfile?: { verificationStatus: VerificationStatus } | null;
  driverProfile?: { verificationStatus: VerificationStatus } | null;
};

export const toUserDto = (user: UserWithProfiles): UserDto => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  preferredLanguage: user.preferredLanguage,
  profileImage: user.profileImage,
  role: user.role,
  status: user.status,
  verificationStatus:
    user.companyProfile?.verificationStatus ??
    user.vendorProfile?.verificationStatus ??
    user.driverProfile?.verificationStatus ??
    null,
  createdAt: user.createdAt
});
