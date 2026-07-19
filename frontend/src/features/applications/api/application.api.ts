import api from "@/lib/axios";

import type {
  Application,
  CreateApplicationPayload,
  UpdateApplicationStatusPayload,
} from "../types/application.types";

export const applicationApi = {
  async applyToPost(
    postId: string,
    payload: CreateApplicationPayload
  ): Promise<Application> {
    const res = await api.post(
      `/applications/posts/${postId}/applications`,
      payload
    );

    return res.data.data;
  },

  async getPostApplications(
    postId: string
  ): Promise<Application[]> {
    const res = await api.get(
      `/applications/posts/${postId}/applications`
    );

    return res.data.data;
  },

  async getMyApplications(): Promise<Application[]> {
    const res = await api.get(
      "/applications/my"
    );

    return res.data.data;
  },

  async updateApplicationStatus(
    applicationId: string,
    payload: UpdateApplicationStatusPayload
  ): Promise<Application> {
    const res = await api.patch(
      `/applications/${applicationId}/status`,
      payload
    );

    return res.data.data;
  },

  async withdrawApplication(
    applicationId: string
  ): Promise<Application> {
    const res = await api.patch(
      `/applications/${applicationId}/withdraw`
    );

    return res.data.data;
  },
};

export default applicationApi;