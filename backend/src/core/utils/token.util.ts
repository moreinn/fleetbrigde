import crypto from "crypto";
import jwt, { SignOptions } from "jsonwebtoken";

import { jwtConfig } from "../../config/jwt.config";
import { JwtPayload } from "../types/auth.types";

const JWT_ALGORITHM = "HS256" as const;

export const signAccessToken = (userId: string, role: JwtPayload["role"]): string =>
  jwt.sign(
    {
      role,
      tokenType: "access"
    },
    jwtConfig.accessSecret,
    {
      subject: userId,
      expiresIn: jwtConfig.accessExpiresIn,
      algorithm: JWT_ALGORITHM
    } as SignOptions
  );

export const signRefreshToken = (userId: string): string =>
  jwt.sign(
    {
      tokenType: "refresh"
    },
    jwtConfig.refreshSecret,
    {
      subject: userId,
      expiresIn: jwtConfig.refreshExpiresIn,
      algorithm: JWT_ALGORITHM
    } as SignOptions
  );

export const verifyAccessToken = (token: string): JwtPayload =>
  jwt.verify(token, jwtConfig.accessSecret, { algorithms: [JWT_ALGORITHM] }) as JwtPayload;

export const verifyRefreshToken = (token: string): JwtPayload =>
  jwt.verify(token, jwtConfig.refreshSecret, { algorithms: [JWT_ALGORITHM] }) as JwtPayload;

export const hashRefreshToken = (token: string): string =>
  crypto.createHmac("sha256", jwtConfig.refreshSecret).update(token).digest("hex");

export const getRefreshTokenExpiryDate = (): Date => {
  const expiresInMs = parseDuration(jwtConfig.refreshExpiresIn);
  return new Date(Date.now() + expiresInMs);
};

const parseDuration = (value: string): number => {
  const match = /^(\d+)([smhd])$/.exec(value);

  if (!match) {
    throw new Error(`Unsupported JWT duration format: ${value}`);
  }

  const amount = Number(match[1]);
  const unit = match[2];

  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000
  };

  return amount * multipliers[unit];
};
