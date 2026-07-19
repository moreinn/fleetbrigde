import { useForm } from "react-hook-form";

import type { CreateContractPayload } from "../types/contract.types";

interface Props {
  loading?: boolean;
  onSubmit: (data: CreateContractPayload) => void;
  applicationId: string;
}

export default function ContractForm({
  loading,
  onSubmit,
  applicationId,
}: Props) {
  const {
    register,
    handleSubmit,
  } = useForm<CreateContractPayload>({
    defaultValues: {
      applicationId,
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl bg-white p-6 shadow"
    >
      <div>
        <label className="mb-1 block font-medium">
          Terms
        </label>

        <textarea
          {...register("terms")}
          className="w-full rounded border p-3"
          rows={4}
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">
          Agreed Amount
        </label>

        <input
          type="number"
          {...register("agreedAmount", {
            valueAsNumber: true,
          })}
          className="w-full rounded border p-3"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">
          Start Date
        </label>

        <input
          type="datetime-local"
          {...register("startDate")}
          className="w-full rounded border p-3"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">
          End Date
        </label>

        <input
          type="datetime-local"
          {...register("endDate")}
          className="w-full rounded border p-3"
        />
      </div>

      <button
        disabled={loading}
        className="rounded bg-blue-600 px-5 py-3 text-white"
      >
        {loading ? "Creating..." : "Create Contract"}
      </button>
    </form>
  );
}