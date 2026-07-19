import { Prisma, RefreshToken, User } from "@prisma/client";

import { prisma } from "../../database/prisma.client";
import { RegisterInput } from "./auth.types";

const userWithProfiles = {
  companyProfile: {
    select: {
      verificationStatus: true
    }
  },
  vendorProfile: {
    select: {
      verificationStatus: true
    }
  },
  driverProfile: {
    select: {
      verificationStatus: true
    }
  }
} satisfies Prisma.UserInclude;

export type AuthUser = Prisma.UserGetPayload<{
  include: typeof userWithProfiles;
}>;

export class AuthRepository {
  async findUserByEmail(email: string): Promise<AuthUser | null> {
    return prisma.user.findUnique({
      where: { email },
      include: userWithProfiles
    });
  }

  async findUserByEmailOrPhone(email: string, phone?: string): Promise<AuthUser | null> {
    return prisma.user.findFirst({
      where: {
        OR: [{ email }, ...(phone ? [{ phone }] : [])]
      },
      include: userWithProfiles
    });
  }

  async findUserById(id: string): Promise<AuthUser | null> {
    return prisma.user.findUnique({
      where: { id },
      include: userWithProfiles
    });
  }

  async createUserWithProfile(input: RegisterInput, passwordHash: string): Promise<AuthUser> {
    return prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name: input.name,
          email: input.email,
          phone: input.phone,
          passwordHash,
          preferredLanguage: input.preferredLanguage,
          role: input.role
        }
      });

      if (input.role === "COMPANY") {
        await tx.companyProfile.create({
          data: {
            userId: user.id,
            companyName: input.name,
            contactPerson: input.name
          }
        });
      }

      if (input.role === "VENDOR") {
        await tx.vendorProfile.create({
          data: {
            userId: user.id,
            businessName: input.name
          }
        });
      }

      if (input.role === "DRIVER") {
        await tx.driverProfile.create({
          data: {
            userId: user.id
          }
        });
      }

      return tx.user.findUniqueOrThrow({
        where: { id: user.id },
        include: userWithProfiles
      });
    });
  }

  async updateLastLoginAt(userId: string): Promise<User> {
    return prisma.user.update({
      where: { id: userId },
      data: {
        lastLoginAt: new Date()
      }
    });
  }

  async createRefreshToken(userId: string, tokenHash: string, expiresAt: Date): Promise<RefreshToken> {
    return prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        expiresAt
      }
    });
  }

  async findActiveRefreshToken(tokenHash: string): Promise<RefreshToken | null> {
    return prisma.refreshToken.findFirst({
      where: {
        tokenHash,
        revokedAt: null,
        expiresAt: {
          gt: new Date()
        }
      }
    });
  }

  async rotateRefreshToken(
    currentTokenId: string,
    userId: string,
    nextTokenHash: string,
    nextExpiresAt: Date
  ): Promise<void> {
    await prisma.$transaction([
      prisma.refreshToken.update({
        where: { id: currentTokenId },
        data: {
          revokedAt: new Date()
        }
      }),
      prisma.refreshToken.create({
        data: {
          userId,
          tokenHash: nextTokenHash,
          expiresAt: nextExpiresAt
        }
      })
    ]);
  }

  async revokeRefreshToken(tokenHash: string): Promise<RefreshToken | null> {
    const refreshToken = await prisma.refreshToken.findUnique({
      where: {
        tokenHash
      }
    });

    if (!refreshToken || refreshToken.revokedAt) {
      return refreshToken;
    }

    return prisma.refreshToken.update({
      where: {
        id: refreshToken.id
      },
      data: {
        revokedAt: new Date()
      }
    });
  }
}
