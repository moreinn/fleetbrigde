import { Link } from "react-router-dom";
import { useState } from "react";
import { useVehicles, useDeleteVehicle } from "../hooks/useVehicles";

export default function VehicleListPage() {
  const { data: vehicles = [], isLoading, isError } = useVehicles();

  const deleteVehicle = useDeleteVehicle();

  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await deleteVehicle.mutateAsync(id);
    } catch (error) {
      console.error(error);
      alert("Failed to delete vehicle.");
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl p-6">
        <h1 className="mb-6 text-3xl font-bold">Vehicles</h1>

        <div className="rounded-lg border bg-white p-10 text-center shadow">
          Loading vehicles...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-7xl p-6">
        <h1 className="mb-6 text-3xl font-bold">Vehicles</h1>

        <div className="rounded-lg border border-red-300 bg-red-50 p-10 text-center text-red-600">
          Failed to load vehicles.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Vehicles</h1>

          <p className="mt-1 text-gray-500">
            Manage your registered fleet.
          </p>
        </div>

        <Link
          to="/vehicles/create"
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          + Add Vehicle
        </Link>
      </div>

      {vehicles.length === 0 ? (
        <div className="rounded-xl border border-dashed p-16 text-center">
          <h2 className="text-xl font-semibold">
            No vehicles found
          </h2>

          <p className="mt-2 text-gray-500">
            Create your first vehicle to get started.
          </p>

          <Link
            to="/vehicles/create"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Create Vehicle
          </Link>
        </div>
      ) : (
        <div className="grid gap-5">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold">
                    {vehicle.registrationNumber}
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                      {vehicle.type}
                    </span>

                    {vehicle.city && (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                        {vehicle.city}
                        {vehicle.state
                          ? `, ${vehicle.state}`
                          : ""}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600">
                    {vehicle.make || "-"}{" "}
                    {vehicle.model || ""}
                  </p>

                  <p className="text-gray-500">
                    Capacity:{" "}
                    {vehicle.capacity
                      ? `${vehicle.capacity} ${vehicle.capacityUnit ?? ""}`
                      : "-"}
                  </p>

                  <p className="text-gray-500">
                    Year: {vehicle.year ?? "-"}
                  </p>

                  {vehicle.description && (
                    <p className="mt-2 text-gray-600">
                      {vehicle.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/vehicles/${vehicle.id}`}
                    className="rounded-lg border px-4 py-2 hover:bg-gray-100"
                  >
                    View
                  </Link>

                  <Link
                    to={`/vehicles/${vehicle.id}/edit`}
                    className="rounded-lg bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() =>
                      handleDelete(vehicle.id)
                    }
                    disabled={deletingId === vehicle.id}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {deletingId === vehicle.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}