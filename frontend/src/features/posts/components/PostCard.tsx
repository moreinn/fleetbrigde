import { Link } from "react-router-dom";

import type { Post } from "../types/post.types";

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="rounded bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          {post.type.replaceAll("_", " ")}
        </span>

        <span className="text-sm text-gray-500">
          {post.status}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-semibold">
        {post.title}
      </h2>

      <p className="mt-2 line-clamp-3 text-gray-600">
        {post.description}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <strong>City:</strong> {post.city}
        </div>

        <div>
          <strong>State:</strong> {post.state}
        </div>

        <div>
          <strong>Quantity:</strong>{" "}
          {post.quantity ?? "-"}
        </div>

        <div>
          <strong>₹</strong>{" "}
          {post.offeredAmount ?? "-"}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          to={`/posts/${post.id}`}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          View
        </Link>

        <Link
          to={`/posts/${post.id}/edit`}
          className="rounded border px-4 py-2"
        >
          Edit
        </Link>
      </div>
    </div>
  );
}