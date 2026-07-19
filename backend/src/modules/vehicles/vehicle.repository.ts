import { Prisma } from "@prisma/client";
import { prisma } from "../../database/prisma.client";
class VehicleRepository {
  async create(
    ownerId: string,
    data: Prisma.VehicleCreateWithoutOwnerInput
  ) {
    return prisma.vehicle.create({
      data: {
        ...data,
        owner: {
          connect: {
            id: ownerId,
          },
        },
      },
    });
  }

  async findAllByOwner(ownerId: string) {
    return prisma.vehicle.findMany({
      where: {
        ownerId,
        deletedAt: null,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string) {
    return prisma.vehicle.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  async findByIdAndOwner(id: string, ownerId: string) {
    return prisma.vehicle.findFirst({
      where: {
        id,
        ownerId,
        deletedAt: null,
      },
    });
  }

  async update(
    id: string,
    data: Prisma.VehicleUpdateInput
  ) {
    return prisma.vehicle.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string) {
    return prisma.vehicle.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}

export default new VehicleRepository();