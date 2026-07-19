import { Prisma, Vehicle } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { prisma } from "../../database/prisma.client";
import { AppError } from "../../core/errors/AppError";
import { ErrorCode } from "../../core/constants/error-codes.constant";

import vehicleRepository from "./vehicle.repository";

class VehicleService {
  private async getVendor(userId: string) {
    const vendor = await prisma.vendorProfile.findUnique({
      where: {
        userId,
      },
    });

    if (!vendor) {
      throw new AppError(
        "Vendor profile not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return vendor;
  }

  async create(
    userId: string,
    data: Prisma.VehicleCreateWithoutOwnerInput
  ): Promise<Vehicle> {
    const vendor = await this.getVendor(userId);

    return vehicleRepository.create(vendor.id, data);
  }

  async getVehicles(userId: string): Promise<Vehicle[]> {
    const vendor = await this.getVendor(userId);

    return vehicleRepository.findAllByOwner(vendor.id);
  }

  async getVehicle(
    userId: string,
    vehicleId: string
  ): Promise<Vehicle> {
    const vendor = await this.getVendor(userId);

    const vehicle = await vehicleRepository.findByIdAndOwner(
      vehicleId,
      vendor.id
    );

    if (!vehicle) {
      throw new AppError(
        "Vehicle not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return vehicle;
  }

  async updateVehicle(
    userId: string,
    vehicleId: string,
    data: Prisma.VehicleUpdateInput
  ): Promise<Vehicle> {
    const vendor = await this.getVendor(userId);

    const vehicle = await vehicleRepository.findByIdAndOwner(
      vehicleId,
      vendor.id
    );

    if (!vehicle) {
      throw new AppError(
        "Vehicle not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return vehicleRepository.update(vehicleId, data);
  }

  async deleteVehicle(
    userId: string,
    vehicleId: string
  ): Promise<Vehicle> {
    const vendor = await this.getVendor(userId);

    const vehicle = await vehicleRepository.findByIdAndOwner(
      vehicleId,
      vendor.id
    );

    if (!vehicle) {
      throw new AppError(
        "Vehicle not found",
        StatusCodes.NOT_FOUND,
        ErrorCode.NOT_FOUND
      );
    }

    return vehicleRepository.delete(vehicleId);
  }
}

export default new VehicleService();