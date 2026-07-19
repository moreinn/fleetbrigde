import { Prisma } from "@prisma/client";
import { prisma } from "../../database/prisma.client";

class VendorRepository {
  async findByUserId(userId: string) {
    return prisma.vendorProfile.findUnique({
      where: {
        userId,
      },
    });
  }

  async update(
    userId: string,
    data: Prisma.VendorProfileUpdateInput
  ) {
    return prisma.vendorProfile.update({
      where: {
        userId,
      },
      data,
    });
  }
}

export default new VendorRepository();