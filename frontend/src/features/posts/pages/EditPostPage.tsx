import { useNavigate, useParams } from "react-router-dom";

import PostForm from "../components/PostForm";

import {
  usePost,
  useUpdatePost,
} from "../hooks/usePosts";

import type { CreatePostPayload } from "../types/post.types";

export default function EditPostPage() {
  const { id = "" } = useParams();

  const navigate = useNavigate();

  const { data: post, isLoading } = usePost(id);

  const updatePost = useUpdatePost();

  async function handleSubmit(
    values: CreatePostPayload
  ) {
    try {
      await updatePost.mutateAsync({
        id,
        payload: values,
      });

      navigate(`/posts/${id}`);
    } catch {
      alert("Failed to update post.");
    }
  }

  if (isLoading)
    return <div className="p-6">Loading...</div>;

  if (!post)
    return (
      <div className="p-6">
        Post not found.
      </div>
    );

  return (
    <div className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Edit Post
      </h1>

      <PostForm
        defaultValues={post}
        loading={updatePost.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}