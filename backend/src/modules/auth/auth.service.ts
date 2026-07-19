import { UserRole, UserStatus } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { logger } from "../../config/logger.config";
import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import { comparePassword, hashPassword } from "../../core/utils/password.util";
import {
  getRefreshTokenExpiryDate,
  hashRefreshToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken
} from "../../core/utils/token.util";
import { toUserDto } from "./auth.mapper";
import { AuthRepository } from "./auth.repository";
import {
  AuthResponse,
  LoginInput,
  LogoutInput,
  RefreshTokenInput,
  RegisterInput,
  UserDto
} from "./auth.types";

export class AuthService {
  constructor(private readonly authRepository = new AuthRepository()) {}

  async register(input: RegisterInput): Promise<AuthResponse> {
    const existingUser = await this.authRepository.findUserByEmailOrPhone(input.email, input.phone);

    if (existingUser) {
      throw new AppError(
        "Email or phone is already registered",
        StatusCodes.CONFLICT,
        ErrorCode.CONFLICT
      );
    }

    const passwordHash = await hashPassword(input.password);
    const user = await this.authRepository.createUserWithProfile(input, passwordHash);
    const tokens = await this.issueTokens(user.id, user.role);

    logger.info("User registered", {
      userId: user.id,
      role: user.role
    });

    return {
      ...tokens,
      user: toUserDto(user)
    };
  }

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await this.authRepository.findUserByEmail(input.email);

    if (!user) {
      throw new AppError(
        "Invalid email or password",
        StatusCodes.UNAUTHORIZED,
        ErrorCode.UNAUTHORIZED
      );
    }

    if (user.status !== UserStatus.ACTIVE || user.deletedAt) {
      throw new AppError("Account is not active", StatusCodes.FORBIDDEN, ErrorCode.FORBIDDEN);
    }

    const isPasswordValid = await comparePassword(input.password, user.passwordHash);

    if (!isPasswordValid) {
      logger.warn("Failed login attempt", { email: input.email });
      throw new AppError(
        "Invalid email or password",
        StatusCodes.UNAUTHORIZED,
        ErrorCode.UNAUTHORIZED
      );
    }

    await this.authRepository.updateLastLoginAt(user.id);
    const tokens = await this.issueTokens(user.id, user.role);

    logger.info("User logged in", {
      userId: user.id,
      role: user.role
    });

    return {
      ...tokens,
      user: toUserDto(user)
    };
  }

  async refreshToken(input: RefreshTokenInput): Promise<AuthResponse> {
    const payload = this.verifyRefreshTokenPayload(input.refreshToken);
    const currentTokenHash = hashRefreshToken(input.refreshToken);
    const currentToken = await this.authRepository.findActiveRefreshToken(currentTokenHash);

    if (!currentToken || currentToken.userId !== payload.sub) {
      throw new AppError("Invalid refresh token", StatusCodes.UNAUTHORIZED, ErrorCode.UNAUTHORIZED);
    }

    const user = await this.authRepository.findUserById(payload.sub);

    if (!user || user.status !== UserStatus.ACTIVE || user.deletedAt) {
      throw new AppError("Account is not active", StatusCodes.FORBIDDEN, ErrorCode.FORBIDDEN);
    }

    const accessToken = signAccessToken(user.id, user.role);
    const refreshToken = signRefreshToken(user.id);
    const nextTokenHash = hashRefreshToken(refreshToken);

    await this.authRepository.rotateRefreshToken(
      currentToken.id,
      user.id,
      nextTokenHash,
      getRefreshTokenExpiryDate()
    );

    return {
      accessToken,
      refreshToken,
      user: toUserDto(user)
    };
  }

  async logout(input: LogoutInput): Promise<void> {
    this.verifyRefreshTokenPayload(input.refreshToken);

    await this.authRepository.revokeRefreshToken(hashRefreshToken(input.refreshToken));
  }

  async getCurrentUser(userId: string): Promise<UserDto> {
    const user = await this.authRepository.findUserById(userId);

    if (!user || user.deletedAt) {
      throw new AppError("User not found", StatusCodes.NOT_FOUND, ErrorCode.NOT_FOUND);
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new AppError("Account is not active", StatusCodes.FORBIDDEN, ErrorCode.FORBIDDEN);
    }

    return toUserDto(user);
  }

  private async issueTokens(userId: string, role: UserRole): Promise<{
    accessToken: string;
    refreshToken: string;
  }> {
    const accessToken = signAccessToken(userId, role);
    const refreshToken = signRefreshToken(userId);

    await this.authRepository.createRefreshToken(
      userId,
      hashRefreshToken(refreshToken),
      getRefreshTokenExpiryDate()
    );

    return {
      accessToken,
      refreshToken
    };
  }

  private verifyRefreshTokenPayload(refreshToken: string): { sub: string } {
    try {
      const payload = verifyRefreshToken(refreshToken);

      if (!payload.sub || payload.tokenType !== "refresh") {
        throw new AppError("Invalid refresh token", StatusCodes.UNAUTHORIZED, ErrorCode.UNAUTHORIZED);
      }

      return {
        sub: payload.sub
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError("Invalid refresh token", StatusCodes.UNAUTHORIZED, ErrorCode.UNAUTHORIZED);
    }
  }
}
