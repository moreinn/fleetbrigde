export type VehicleType =
  | "TRUCK"
  | "VAN"
  | "PICKUP"
  | "TRAILER"
  | "BUS"
  | "CAR"
  | "OTHER";

export interface Vehicle {
  id: string;
  registrationNumber: string;
  type: VehicleType;
  make?: string;
  model?: string;
  year?: number;
  capacity?: number;
  capacityUnit?: string;
  city?: string;
  state?: string;
  description?: string;
}

export interface CreateVehiclePayload {
  registrationNumber: string;
  type: VehicleType;
  make?: string;
  model?: string;
  year?: number;
  capacity?: number;
  capacityUnit?: string;
  city?: string;
  state?: string;
  description?: string;
}

export interface UpdateVehiclePayload
  extends Partial<CreateVehiclePayload> {}

export interface VehicleResponse {
  success: boolean;
  data: Vehicle;
}