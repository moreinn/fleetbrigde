import { Link } from "react-router-dom";

import PostCard from "../components/PostCard";

import {
  useDeletePost,
  usePosts,
} from "../hooks/usePosts";

export default function PostListPage() {
  const { data, isLoading, isError } = usePosts();

  const deletePost = useDeletePost();

  async function handleDelete(id: string) {
    const ok = window.confirm(
      "Delete this post?"
    );

    if (!ok) return;

    try {
      await deletePost.mutateAsync(id);
    } catch {
      alert("Unable to delete.");
    }
  }

  if (isLoading)
    return <div className="p-6">Loading...</div>;

  if (isError)
    return (
      <div className="p-6">
        Failed to load posts.
      </div>
    );

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Posts
        </h1>

        <Link
          to="/posts/new"
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Create Post
        </Link>
      </div>

      {data?.length === 0 && (
        <div>No posts found.</div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {data?.map((post) => (
          <div key={post.id} className="relative">
            <PostCard post={post} />

            <button
              onClick={() =>
                handleDelete(post.id)
              }
              className="absolute right-5 top-5 rounded bg-red-600 px-3 py-1 text-white"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}