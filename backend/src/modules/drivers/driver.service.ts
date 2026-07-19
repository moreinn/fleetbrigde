import { LicenseType } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import driverRepository from "./driver.repository";

type UpdateDriverInput = {
  licenseNumber?: string;
  licenseType?: LicenseType;
  licenseExpiryDate?: Date;
  yearsOfExperience?: number;
  bio?: string;
  city?: string;
  state?: string;
  address?: string;
};

class DriverService {
  async getProfile(userId: string) {
    const driver = await driverRepository.findByUserId(userId);

    if (!driver) {
      throw new AppError(
        "Driver profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return driver;
  }

  async updateProfile(
    userId: string,
    data: UpdateDriverInput
  ) {
    const driver = await driverRepository.findByUserId(userId);

    if (!driver) {
      throw new AppError(
        "Driver profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return driverRepository.update(userId, data);
  }
}

export default new DriverService();
