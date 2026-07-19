import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import VehicleForm from "../components/VehicleForm";
import {
  useVehicle,
  useUpdateVehicle,
} from "../hooks/useVehicles";

import type { CreateVehiclePayload } from "../types/vehicle.types";

export default function EditVehiclePage() {
  const { id = "" } = useParams();

  const navigate = useNavigate();

  const {
    data: vehicle,
    isLoading,
    isError,
  } = useVehicle(id);

  const updateVehicle = useUpdateVehicle();

  useEffect(() => {
    if (isError) {
      alert("Vehicle not found");
      navigate("/vehicles");
    }
  }, [isError, navigate]);

  const handleSubmit = async (
    values: CreateVehiclePayload
  ) => {
    try {
      await updateVehicle.mutateAsync({
        id,
        payload: values,
      });

      alert("Vehicle updated successfully.");

      navigate("/vehicles");
    } catch (error) {
      console.error(error);
      alert("Failed to update vehicle.");
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl p-8">
        <div className="rounded-lg border bg-white p-10 shadow">
          Loading vehicle...
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-5xl p-8">
        <div className="rounded-lg border border-red-300 bg-red-50 p-10 text-center text-red-600">
          Vehicle not found.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Edit Vehicle
        </h1>

        <p className="mt-2 text-gray-500">
          Update vehicle information.
        </p>
      </div>

      <VehicleForm
        defaultValues={{
          registrationNumber:
            vehicle.registrationNumber,
          type: vehicle.type,
          make: vehicle.make ?? "",
          model: vehicle.model ?? "",
          year: vehicle.year,
          capacity: vehicle.capacity,
          capacityUnit:
            vehicle.capacityUnit ?? "",
          city: vehicle.city ?? "",
          state: vehicle.state ?? "",
          description:
            vehicle.description ?? "",
        }}
        onSubmit={handleSubmit}
        loading={updateVehicle.isPending}
      />
    </div>
  );
}