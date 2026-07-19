import api from "@/lib/axios";

import type {
  Contract,
  CreateContractPayload,
  UpdateContractStatusPayload,
} from "../types/contract.types";

const BASE_URL = "/contracts";

export const contractApi = {
  async createContract(
    payload: CreateContractPayload
  ): Promise<Contract> {
    const res = await api.post(BASE_URL, payload);

    return res.data.data;
  },

  async getMyContracts(): Promise<Contract[]> {
    const res = await api.get(`${BASE_URL}/my`);

    return res.data.data;
  },

  async getContract(
    contractId: string
  ): Promise<Contract> {
    const res = await api.get(
      `${BASE_URL}/${contractId}`
    );

    return res.data.data;
  },

  async updateStatus(
    contractId: string,
    payload: UpdateContractStatusPayload
  ): Promise<Contract> {
    const res = await api.patch(
      `${BASE_URL}/${contractId}/status`,
      payload
    );

    return res.data.data;
  },
};

export default contractApi;