import ContractCard from "../components/ContractCard";
import { useMyContracts } from "../hooks/useContracts";

export default function ContractListPage() {
  const {
    data: contracts,
    isLoading,
    isError,
  } = useMyContracts();

  if (isLoading) {
    return (
      <div className="p-6">
        Loading contracts...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 text-red-500">
        Failed to load contracts.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        My Contracts
      </h1>

      {!contracts || contracts.length === 0 ? (
        <div className="rounded-lg border bg-white p-8 text-center">
          No contracts found.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {contracts.map((contract) => (
            <ContractCard
              key={contract.id}
              contract={contract}
            />
          ))}
        </div>
      )}
    </div>
  );
}