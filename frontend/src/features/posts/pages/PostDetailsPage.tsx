import { useNavigate, useParams } from "react-router-dom";

import {
  useDeletePost,
  usePost,
} from "../hooks/usePosts";

export default function PostDetailsPage() {
  const { id = "" } = useParams();

  const navigate = useNavigate();

  const { data: post, isLoading, isError } = usePost(id);

  const deletePost = useDeletePost();

  async function handleDelete() {
    const ok = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!ok) return;

    try {
      await deletePost.mutateAsync(id);

      navigate("/posts");
    } catch {
      alert("Failed to delete post.");
    }
  }

  if (isLoading)
    return <div className="p-6">Loading...</div>;

  if (isError || !post)
    return (
      <div className="p-6">
        Post not found.
      </div>
    );

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <button
        onClick={() => navigate(-1)}
        className="rounded border px-4 py-2"
      >
        ← Back
      </button>

      <div className="rounded-xl bg-white p-6 shadow">
        <div className="flex items-center justify-between">
          <span className="rounded bg-blue-100 px-3 py-1 text-blue-700">
            {post.type.replaceAll("_", " ")}
          </span>

          <span>{post.status}</span>
        </div>

        <h1 className="mt-5 text-3xl font-bold">
          {post.title}
        </h1>

        <p className="mt-5 whitespace-pre-wrap text-gray-700">
          {post.description}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-5">
          <div>
            <strong>Quantity</strong>

            <p>{post.quantity ?? "-"}</p>
          </div>

          <div>
            <strong>Offered Amount</strong>

            <p>₹ {post.offeredAmount ?? "-"}</p>
          </div>

          <div>
            <strong>City</strong>

            <p>{post.city}</p>
          </div>

          <div>
            <strong>State</strong>

            <p>{post.state}</p>
          </div>

          <div>
            <strong>Start Date</strong>

            <p>{post.startDate ?? "-"}</p>
          </div>

          <div>
            <strong>Expiry Date</strong>

            <p>{post.expiryDate ?? "-"}</p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={() =>
              navigate(`/posts/${post.id}/edit`)
            }
            className="rounded bg-blue-600 px-5 py-2 text-white"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="rounded bg-red-600 px-5 py-2 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}