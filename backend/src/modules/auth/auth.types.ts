import { UserRole, UserStatus, VerificationStatus } from "@prisma/client";

export type RegisterInput = {
  name: string;
  email: string;
  phone?: string;
  password: string;
  preferredLanguage: string;
  role: Exclude<UserRole, "ADMIN">;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RefreshTokenInput = {
  refreshToken: string;
};

export type LogoutInput = {
  refreshToken: string;
};

export type UserDto = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  preferredLanguage: string;
  profileImage: string | null;
  role: UserRole;
  status: UserStatus;
  verificationStatus: VerificationStatus | null;
  createdAt: Date;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type AuthResponse = AuthTokens & {
  user: UserDto;
};
