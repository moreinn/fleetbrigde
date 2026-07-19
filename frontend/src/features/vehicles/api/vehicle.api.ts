import api from "../../../lib/axios";

import type {
  Vehicle,
  CreateVehiclePayload,
  UpdateVehiclePayload,
} from "../types/vehicle.types";

export interface VehicleImage {
  id: string;
  imageUrl: string;
  createdAt: string;
}

export interface VehicleDocument {
  id: string;
  documentType: string;
  documentUrl: string;
  createdAt: string;
}

export async function getVehicles(): Promise<Vehicle[]> {
  const res = await api.get("/vehicles");
  return res.data.data;
}

export async function getVehicle(id: string): Promise<Vehicle> {
  const res = await api.get(`/vehicles/${id}`);
  return res.data.data;
}

export async function createVehicle(
  payload: CreateVehiclePayload
) {
  const res = await api.post("/vehicles", payload);
  return res.data.data;
}

export async function updateVehicle(
  id: string,
  payload: UpdateVehiclePayload
) {
  const res = await api.patch(`/vehicles/${id}`, payload);
  return res.data.data;
}

export async function deleteVehicle(id: string) {
  const res = await api.delete(`/vehicles/${id}`);
  return res.data.data;
}

/* -------------------------------- Images ------------------------------- */

export async function getVehicleImages(
  vehicleId: string
): Promise<VehicleImage[]> {
  const res = await api.get(`/vehicles/${vehicleId}/images`);
  return res.data.data;
}

export async function uploadVehicleImage(
  vehicleId: string,
  file: File
) {
  const formData = new FormData();

  formData.append("image", file);

  const res = await api.post(
    `/vehicles/${vehicleId}/images`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data.data;
}

export async function deleteVehicleImage(imageId: string) {
  const res = await api.delete(`/vehicle-images/${imageId}`);
  return res.data.data;
}

/* ------------------------------ Documents ------------------------------ */

export async function getVehicleDocuments(
  vehicleId: string
): Promise<VehicleDocument[]> {
  const res = await api.get(
    `/vehicles/${vehicleId}/documents`
  );

  return res.data.data;
}

export async function getVehicleDocument(
  documentId: string
): Promise<VehicleDocument> {
  const res = await api.get(
    `/vehicle-documents/${documentId}`
  );

  return res.data.data;
}

export async function uploadVehicleDocument(
  vehicleId: string,
  file: File,
  documentType: string
) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("documentType", documentType);

  const res = await api.post(
    `/vehicles/${vehicleId}/documents`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data.data;
}

export async function deleteVehicleDocument(
  documentId: string
) {
  const res = await api.delete(
    `/vehicle-documents/${documentId}`
  );

  return res.data.data;
}