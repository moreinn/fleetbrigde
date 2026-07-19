import { Prisma, VehicleDocument } from "@prisma/client";

import { prisma } from "../../database/prisma.client";

class VehicleDocumentRepository {
  async create(
    vehicleId: string,
    data: Prisma.VehicleDocumentCreateWithoutVehicleInput
  ): Promise<VehicleDocument> {
    return prisma.vehicleDocument.create({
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

  async findAllByVehicleId(vehicleId: string): Promise<VehicleDocument[]> {
    return prisma.vehicleDocument.findMany({
      where: {
        vehicleId,
        deletedAt: null,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string): Promise<VehicleDocument | null> {
    return prisma.vehicleDocument.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  async update(
    id: string,
    data: Prisma.VehicleDocumentUpdateInput
  ): Promise<VehicleDocument> {
    return prisma.vehicleDocument.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: string): Promise<VehicleDocument> {
    return prisma.vehicleDocument.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}

export default new VehicleDocumentRepository();
