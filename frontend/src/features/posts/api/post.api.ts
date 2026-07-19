import api from "../../../lib/axios";

import type {
  Post,
  CreatePostPayload,
  UpdatePostPayload,
} from "../types/post.types";

const BASE_URL = "/posts";

export const postApi = {
  async getPosts(): Promise<Post[]> {
    const res = await api.get(BASE_URL);
    return res.data.data;
  },

  async getPost(id: string): Promise<Post> {
    const res = await api.get(`${BASE_URL}/${id}`);
    return res.data.data;
  },

  async createPost(payload: CreatePostPayload): Promise<Post> {
    const res = await api.post(BASE_URL, payload);
    return res.data.data;
  },

  async updatePost(
    id: string,
    payload: UpdatePostPayload
  ): Promise<Post> {
    const res = await api.patch(`${BASE_URL}/${id}`, payload);
    return res.data.data;
  },

  async deletePost(id: string): Promise<void> {
    await api.delete(`${BASE_URL}/${id}`);
  },
};