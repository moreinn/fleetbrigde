import { useForm } from "react-hook-form";

import type {
  CreatePostPayload,
  PostType,
} from "../types/post.types";

interface PostFormProps {
  defaultValues?: Partial<CreatePostPayload>;
  loading?: boolean;
  onSubmit: (data: CreatePostPayload) => void;
}

const postTypes: PostType[] = [
  "NEED_VEHICLE",
  "NEED_DRIVER",
  "VEHICLE_AVAILABLE",
  "DRIVER_AVAILABLE",
];

export default function PostForm({
  defaultValues,
  loading = false,
  onSubmit,
}: PostFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePostPayload>({
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl bg-white p-6 shadow"
    >
      <div>
        <label className="mb-1 block font-medium">Post Type</label>

        <select
          {...register("type", {
            required: "Post type is required",
          })}
          className="w-full rounded-lg border p-3"
        >
          <option value="">Select Type</option>

          {postTypes.map((type) => (
            <option key={type} value={type}>
              {type.replaceAll("_", " ")}
            </option>
          ))}
        </select>

        <p className="mt-1 text-sm text-red-500">
          {errors.type?.message}
        </p>
      </div>

      <div>
        <label className="mb-1 block font-medium">Title</label>

        <input
          type="text"
          {...register("title", {
            required: "Title is required",
          })}
          className="w-full rounded-lg border p-3"
        />

        <p className="mt-1 text-sm text-red-500">
          {errors.title?.message}
        </p>
      </div>

      <div>
        <label className="mb-1 block font-medium">
          Description
        </label>

        <textarea
          rows={5}
          {...register("description", {
            required: "Description is required",
          })}
          className="w-full rounded-lg border p-3"
        />

        <p className="mt-1 text-sm text-red-500">
          {errors.description?.message}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block font-medium">
            Quantity
          </label>

          <input
            type="number"
            {...register("quantity", {
              valueAsNumber: true,
            })}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-1 block font-medium">
            Offered Amount
          </label>

          <input
            type="number"
            step="0.01"
            {...register("offeredAmount", {
              valueAsNumber: true,
            })}
            className="w-full rounded-lg border p-3"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block font-medium">City</label>

          <input
            type="text"
            {...register("city", {
              required: "City is required",
            })}
            className="w-full rounded-lg border p-3"
          />

          <p className="mt-1 text-sm text-red-500">
            {errors.city?.message}
          </p>
        </div>

        <div>
          <label className="mb-1 block font-medium">State</label>

          <input
            type="text"
            {...register("state", {
              required: "State is required",
            })}
            className="w-full rounded-lg border p-3"
          />

          <p className="mt-1 text-sm text-red-500">
            {errors.state?.message}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block font-medium">
            Start Date
          </label>

          <input
            type="date"
            {...register("startDate")}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-1 block font-medium">
            Expiry Date
          </label>

          <input
            type="date"
            {...register("expiryDate")}
            className="w-full rounded-lg border p-3"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Post"}
      </button>
    </form>
  );
}