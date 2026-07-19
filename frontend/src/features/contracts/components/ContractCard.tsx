import { Link } from "react-router-dom";

import type { Contract } from "../types/contract.types";

interface Props {
  contract: Contract;
}

export default function ContractCard({
  contract,
}: Props) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          Contract
        </h2>

        <span className="rounded bg-green-100 px-3 py-1 text-sm text-green-700">
          {contract.status}
        </span>
      </div>

      <div className="mt-5 space-y-2 text-sm">
        <p>
          <strong>Application:</strong>{" "}
          {contract.applicationId}
        </p>

        <p>
          <strong>Amount:</strong> ₹
          {contract.agreedAmount ?? "-"}
        </p>

        <p>
          <strong>Start:</strong>{" "}
          {contract.startDate ?? "-"}
        </p>

        <p>
          <strong>End:</strong>{" "}
          {contract.endDate ?? "-"}
        </p>
      </div>

      <div className="mt-6">
        <Link
          to={`/contracts/${contract.id}`}
          state={{ contract }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          View Contract
        </Link>
      </div>
    </div>
  );
}