import { useForm } from "react-hook-form";

import type {
  CreateApplicationPayload,
} from "../types/application.types";

interface Props {
  loading?: boolean;
  defaultValues?: Partial<CreateApplicationPayload>;
  onSubmit: (
    data: CreateApplicationPayload
  ) => void;
}

export default function ApplicationForm({
  loading = false,
  defaultValues,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
  } = useForm<CreateApplicationPayload>({
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-xl bg-white p-6 shadow"
    >
      <div>
        <label className="mb-2 block font-medium">
          Message
        </label>

        <textarea
          rows={5}
          {...register("message")}
          className="w-full rounded-lg border p-3"
          placeholder="Tell the company why you're a good fit..."
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Proposed Budget
        </label>

        <input
          type="number"
          step="0.01"
          {...register("proposedBudget", {
            valueAsNumber: true,
          })}
          className="w-full rounded-lg border p-3"
          placeholder="Enter your quotation"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Vehicle ID (Optional)
        </label>

        <input
          {...register("vehicleId")}
          className="w-full rounded-lg border p-3"
          placeholder="Vehicle UUID"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Apply"}
      </button>
    </form>
  );
}