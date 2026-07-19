import { useNavigate, useSearchParams } from "react-router-dom";

import ContractForm from "../components/ContractForm";
import { useCreateContract } from "../hooks/useContracts";

import type { CreateContractPayload } from "../types/contract.types";

export default function CreateContractPage() {
  const navigate = useNavigate();

  const [params] = useSearchParams();

  const applicationId = params.get("applicationId") ?? "";

  const createContract = useCreateContract();

  async function onSubmit(
    data: CreateContractPayload
  ) {
    await createContract.mutateAsync(data);

    navigate("/contracts");
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Create Contract
      </h1>

      <ContractForm
        applicationId={applicationId}
        loading={createContract.isPending}
        onSubmit={onSubmit}
      />
    </div>
  );
}