import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteVehicle,
  useVehicle,
} from "../hooks/useVehicles";

export default function VehicleDetailsPage() {
  const { id = "" } = useParams();

  const navigate = useNavigate();

  const {
    data: vehicle,
    isLoading,
    isError,
  } = useVehicle(id);

  const deleteVehicle = useDeleteVehicle();

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmed) return;

    try {
      await deleteVehicle.mutateAsync(id);

      navigate("/vehicles");
    } catch (error) {
      console.error(error);

      alert("Failed to delete vehicle.");
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl p-8">
        <div className="rounded-xl border bg-white p-10 shadow">
          Loading vehicle...
        </div>
      </div>
    );
  }

  if (isError || !vehicle) {
    return (
      <div className="mx-auto max-w-6xl p-8">
        <div className="rounded-xl border border-red-300 bg-red-50 p-10 text-center">
          Vehicle not found.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link
            to="/vehicles"
            className="text-blue-600 hover:underline"
          >
            ← Back
          </Link>

          <h1 className="mt-3 text-3xl font-bold">
            {vehicle.registrationNumber}
          </h1>

          <p className="mt-2 text-gray-500">
            Vehicle Details
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to={`/vehicles/${vehicle.id}/edit`}
            className="rounded-lg bg-yellow-500 px-5 py-3 text-white hover:bg-yellow-600"
          >
            Edit
          </Link>

          <button
            onClick={handleDelete}
            disabled={deleteVehicle.isPending}
            className="rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {deleteVehicle.isPending
              ? "Deleting..."
              : "Delete"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Basic Information
          </h2>

          <div className="space-y-4">
            <DetailRow
              label="Registration Number"
              value={vehicle.registrationNumber}
            />

            <DetailRow
              label="Vehicle Type"
              value={vehicle.type}
            />

            <DetailRow
              label="Make"
              value={vehicle.make}
            />

            <DetailRow
              label="Model"
              value={vehicle.model}
            />

            <DetailRow
              label="Year"
              value={
                vehicle.year
                  ? vehicle.year.toString()
                  : "-"
              }
            />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Capacity & Location
          </h2>

          <div className="space-y-4">
            <DetailRow
              label="Capacity"
              value={
                vehicle.capacity
                  ? `${vehicle.capacity} ${
                      vehicle.capacityUnit ?? ""
                    }`
                  : "-"
              }
            />

            <DetailRow
              label="City"
              value={vehicle.city}
            />

            <DetailRow
              label="State"
              value={vehicle.state}
            />

            <DetailRow
              label="Description"
              value={vehicle.description}
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Images
            </h2>

            <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              Upload Image
            </button>
          </div>

          <div className="rounded-lg border border-dashed p-12 text-center text-gray-500">
            VehicleImageManager will be added next.
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Documents
            </h2>

            <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              Upload Document
            </button>
          </div>

          <div className="rounded-lg border border-dashed p-12 text-center text-gray-500">
            VehicleDocumentManager will be added next.
          </div>
        </div>
      </div>
    </div>
  );
}

interface DetailRowProps {
  label: string;
  value?: string;
}

function DetailRow({
  label,
  value,
}: DetailRowProps) {
  return (
    <div className="flex items-center justify-between border-b pb-3">
      <span className="font-medium text-gray-600">
        {label}
      </span>

      <span className="text-right">
        {value || "-"}
      </span>
    </div>
  );
}