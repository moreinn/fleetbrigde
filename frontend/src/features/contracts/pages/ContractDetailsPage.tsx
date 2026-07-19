import { useLocation } from "react-router-dom";

import {
  useContract,
  useUpdateContractStatus,
} from "../hooks/useContracts";

import type { ContractStatus } from "../types/contract.types";

export default function ContractDetailsPage() {
  const location = useLocation();

  const contract = location.state?.contract;

  const contractId = contract?.id;

  const {
    data,
    isLoading,
    isError,
  } = useContract(contractId);

  const updateStatus = useUpdateContractStatus();

  if (!contractId) {
    return (
      <div className="p-6">
        Contract not found.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="p-6">
        Loading contract...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6 text-red-500">
        Failed to load contract.
      </div>
    );
  }

async function handleStatus(
  status: ContractStatus
) {
  if (!data) return;

  await updateStatus.mutateAsync({
    contractId: data.id,
    payload: {
      status,
    },
  });
}

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold">
          Contract Details
        </h1>

        <div className="space-y-3">
          <p>
            <strong>Status:</strong>{" "}
            {data.status}
          </p>

          <p>
            <strong>Amount:</strong> ₹
            {data.agreedAmount ?? "-"}
          </p>

          <p>
            <strong>Terms:</strong>{" "}
            {data.terms ?? "-"}
          </p>

          <p>
            <strong>Start Date:</strong>{" "}
            {data.startDate ?? "-"}
          </p>

          <p>
            <strong>End Date:</strong>{" "}
            {data.endDate ?? "-"}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() =>
              handleStatus("ACTIVE")
            }
            className="rounded bg-green-600 px-4 py-2 text-white"
          >
            Activate
          </button>

          <button
            onClick={() =>
              handleStatus("COMPLETED")
            }
            className="rounded bg-blue-600 px-4 py-2 text-white"
          >
            Complete
          </button>

          <button
            onClick={() =>
              handleStatus("CANCELLED")
            }
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}