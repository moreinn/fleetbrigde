import { UserRole, UserStatus } from "@prisma/client";

export type AuthenticatedUser = {
  id: string;
  role: UserRole;
  status: UserStatus;
};

export type JwtTokenType = "access" | "refresh";

export type JwtPayload = {
  sub: string;
  role?: UserRole;
  tokenType: JwtTokenType;
};
