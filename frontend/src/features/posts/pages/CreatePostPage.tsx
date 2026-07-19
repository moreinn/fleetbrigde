import { useNavigate } from "react-router-dom";

import PostForm from "../components/PostForm";
import { useCreatePost } from "../hooks/usePosts";

import type { CreatePostPayload } from "../types/post.types";

export default function CreatePostPage() {
  const navigate = useNavigate();

  const createPost = useCreatePost();

  async function handleSubmit(data: CreatePostPayload) {
    try {
      await createPost.mutateAsync(data);

      navigate("/posts");
    } catch (error) {
      console.error(error);
      alert("Failed to create post.");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">
        Create Post
      </h1>

      <PostForm
        onSubmit={handleSubmit}
        loading={createPost.isPending}
      />
    </div>
  );
}