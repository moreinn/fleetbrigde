import { StatusCodes } from "http-status-codes";

import { ErrorCode } from "../../core/constants/error-codes.constant";
import { AppError } from "../../core/errors/AppError";
import companyRepository from "./company.repository";

type UpdateCompanyInput = {
  companyName?: string;
  contactPerson?: string;
  registrationNumber?: string;
  taxId?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  description?: string;
};

class CompanyService {
  async getProfile(userId: string) {
    const company = await companyRepository.findByUserId(userId);

    if (!company) {
      throw new AppError(
        "Company profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return company;
  }

  async updateProfile(userId: string, data: UpdateCompanyInput) {
    const company = await companyRepository.findByUserId(userId);

    if (!company) {
      throw new AppError(
        "Company profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return companyRepository.update(userId, data);
  }
}

export default new CompanyService();
