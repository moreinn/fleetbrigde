import { StatusCodes } from "http-status-codes";

import { AppError } from "../../core/errors/AppError";
import { ErrorCode } from "../../core/constants/error-codes.constant";

import vendorRepository from "./vendor.repository";

type UpdateVendorInput = {
  businessName?: string;
  taxId?: string;
  description?: string;
  address?: string;
  city?: string;
  state?: string;
};

class VendorService {
  async getProfile(userId: string) {
    const vendor = await vendorRepository.findByUserId(userId);

    if (!vendor) {
      throw new AppError(
        "Vendor profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return vendor;
  }

  async updateProfile(
    userId: string,
    data: UpdateVendorInput
  ) {
    await this.getProfile(userId);

    return vendorRepository.update(userId, data);
  }
}

export default new VendorService();
