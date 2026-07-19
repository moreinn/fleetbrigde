import { Prisma } from "@prisma/client";
import { prisma } from "../../database/prisma.client";

class CompanyRepository {
  async findByUserId(userId: string) {
    return prisma.companyProfile.findUnique({
      where: {
        userId,
      },
    });
  }

  async update(userId: string, data: Prisma.CompanyProfileUpdateInput) {
    return prisma.companyProfile.update({
      where: {
        userId,
      },
      data,
    });
  }
}

export default new CompanyRepository();