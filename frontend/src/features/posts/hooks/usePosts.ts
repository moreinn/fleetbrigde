import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { postApi } from "../api/post.api";
import type {
  CreatePostPayload,
  UpdatePostPayload,
} from "../types/post.types";

const QUERY_KEY = ["posts"];

export function usePosts() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: postApi.getPosts,
  });
}

export function usePost(id: string) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => postApi.getPost(id),
    enabled: !!id,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePostPayload) =>
      postApi.createPost(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdatePostPayload;
    }) => postApi.updatePost(id, payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });

      queryClient.invalidateQueries({
        queryKey: [...QUERY_KEY, variables.id],
      });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postApi.deletePost,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}