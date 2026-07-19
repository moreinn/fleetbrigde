import { Prisma, VehicleImage } from "@prisma/client";

import { prisma } from "../../database/prisma.client";

class VehicleImageRepository {
  async create(
    vehicleId: string,
    data: Prisma.VehicleImageCreateWithoutVehicleInput
  ): Promise<VehicleImage> {
    return prisma.vehicleImage.create({
      data: {
        ...data,
        vehicle: {
          connect: {
            id: vehicleId,
          },
        },
      },
    });
  }

  async createMany(
    vehicleId: string,
    images: Prisma.VehicleImageCreateWithoutVehicleInput[]
  ): Promise<Prisma.BatchPayload> {
    return prisma.vehicleImage.createMany({
      data: images.map((img) => ({
        ...img,
        vehicleId,
      })),
    });
  }

  async findAllByVehicleId(vehicleId: string): Promise<VehicleImage[]> {
    return prisma.vehicleImage.findMany({
      where: {
        vehicleId,
        deletedAt: null,
      },
      orderBy: {
        sortOrder: "asc",
      },
    });
  }

  async findById(id: string): Promise<VehicleImage | null> {
    return prisma.vehicleImage.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  async delete(id: string): Promise<VehicleImage> {
    return prisma.vehicleImage.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}

export default new VehicleImageRepository();
