import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import applicationApi from "../api/application.api";

import type {
  CreateApplicationPayload,
  UpdateApplicationStatusPayload,
} from "../types/application.types";

const APPLICATIONS_KEY = ["applications"];

export function useMyApplications() {
  return useQuery({
    queryKey: [...APPLICATIONS_KEY, "my"],
    queryFn: () => applicationApi.getMyApplications(),
  });
}

export function usePostApplications(postId: string) {
  return useQuery({
    queryKey: [...APPLICATIONS_KEY, "post", postId],
    queryFn: () =>
      applicationApi.getPostApplications(postId),
    enabled: !!postId,
  });
}

export function useApplyToPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      payload,
    }: {
      postId: string;
      payload: CreateApplicationPayload;
    }) =>
      applicationApi.applyToPost(
        postId,
        payload
      ),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: [...APPLICATIONS_KEY, "my"],
      });

      queryClient.invalidateQueries({
        queryKey: [
          ...APPLICATIONS_KEY,
          "post",
          variables.postId,
        ],
      });
    },
  });
}

export function useUpdateApplicationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      applicationId,
      payload,
    }: {
      applicationId: string;
      payload: UpdateApplicationStatusPayload;
    }) =>
      applicationApi.updateApplicationStatus(
        applicationId,
        payload
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: APPLICATIONS_KEY,
      });
    },
  });
}

export function useWithdrawApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (applicationId: string) =>
      applicationApi.withdrawApplication(
        applicationId
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: APPLICATIONS_KEY,
      });
    },
  });
}