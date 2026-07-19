import { useNavigate } from "react-router-dom";

import VehicleForm from "../components/VehicleForm";
import { useCreateVehicle } from "../hooks/useVehicles";

import type { CreateVehiclePayload } from "../types/vehicle.types";

export default function CreateVehiclePage() {
  const navigate = useNavigate();

  const createVehicle = useCreateVehicle();

  const handleSubmit = async (
    values: CreateVehiclePayload
  ) => {
    try {
      await createVehicle.mutateAsync(values);

      alert("Vehicle created successfully.");

      navigate("/vehicles");
    } catch (error) {
      console.error(error);
      alert("Failed to create vehicle.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Add Vehicle
        </h1>

        <p className="mt-2 text-gray-500">
          Register a new vehicle to your fleet.
        </p>
      </div>

      <VehicleForm
        onSubmit={handleSubmit}
        loading={createVehicle.isPending}
      />
    </div>
  );
}