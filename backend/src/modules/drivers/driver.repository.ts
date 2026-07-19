import { Prisma } from "@prisma/client";
import { prisma } from "../../database/prisma.client";

class DriverRepository {
  async findByUserId(userId: string) {
    return prisma.driverProfile.findUnique({
      where: {
        userId,
      },
    });
  }

  async update(
    userId: string,
    data: Prisma.DriverProfileUpdateInput
  ) {
    return prisma.driverProfile.update({
      where: {
        userId,
      },
      data,
    });
  }
}

export default new DriverRepository();