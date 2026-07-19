import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import contractApi from "../api/contract.api";

import type {
  CreateContractPayload,
  UpdateContractStatusPayload,
} from "../types/contract.types";

const QUERY_KEY = ["contracts"];

export function useMyContracts() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: contractApi.getMyContracts,
  });
}

export function useContract(contractId: string) {
  return useQuery({
    queryKey: [...QUERY_KEY, contractId],
    queryFn: () =>
      contractApi.getContract(contractId),
    enabled: !!contractId,
  });
}

export function useCreateContract() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      payload: CreateContractPayload
    ) => contractApi.createContract(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateContractStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      contractId,
      payload,
    }: {
      contractId: string;
      payload: UpdateContractStatusPayload;
    }) =>
      contractApi.updateStatus(
        contractId,
        payload
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });

      queryClient.invalidateQueries({
        queryKey: [
          ...QUERY_KEY,
          variables.contractId,
        ],
      });
    },
  });
}