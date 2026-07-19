import { useForm } from "react-hook-form";
import type {
  VehicleType,
  CreateVehiclePayload,
} from "../types/vehicle.types";

interface VehicleFormProps {
  defaultValues?: Partial<CreateVehiclePayload>;
  onSubmit: (
    data: CreateVehiclePayload
  ) => void | Promise<void>;
  loading?: boolean;
}

const vehicleTypes: VehicleType[] = [
  "TRUCK",
  "VAN",
  "PICKUP",
  "TRAILER",
  "BUS",
  "CAR",
  "OTHER",
];

export default function VehicleForm({
  defaultValues,
  onSubmit,
  loading = false,
}: VehicleFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateVehiclePayload>({
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl bg-white p-6 shadow"
    >
      <div>
        <label className="mb-1 block text-sm font-medium">
          Registration Number
        </label>

        <input
          {...register("registrationNumber", {
            required: "Registration Number is required",
          })}
          className="w-full rounded-lg border p-3"
        />

        <p className="text-sm text-red-500">
          {errors.registrationNumber?.message}
        </p>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Vehicle Type
        </label>

        <select
          {...register("type", {
            required: "Vehicle Type is required",
          })}
          className="w-full rounded-lg border p-3"
        >
          <option value="">Select Vehicle</option>

          {vehicleTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        <p className="text-sm text-red-500">
          {errors.type?.message}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          placeholder="Make"
          {...register("make")}
          className="rounded-lg border p-3"
        />

        <input
          placeholder="Model"
          {...register("model")}
          className="rounded-lg border p-3"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="number"
          placeholder="Year"
          {...register("year", {
            valueAsNumber: true,
          })}
          className="rounded-lg border p-3"
        />

        <input
          type="number"
          placeholder="Capacity"
          {...register("capacity", {
            valueAsNumber: true,
          })}
          className="rounded-lg border p-3"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          placeholder="Capacity Unit"
          {...register("capacityUnit")}
          className="rounded-lg border p-3"
        />

        <input
          placeholder="City"
          {...register("city")}
          className="rounded-lg border p-3"
        />
      </div>

      <input
        placeholder="State"
        {...register("state")}
        className="w-full rounded-lg border p-3"
      />

      <textarea
        rows={4}
        placeholder="Description"
        {...register("description")}
        className="w-full rounded-lg border p-3"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {loading
          ? "Saving..."
          : defaultValues
          ? "Update Vehicle"
          : "Create Vehicle"}
      </button>
    </form>
  );
}