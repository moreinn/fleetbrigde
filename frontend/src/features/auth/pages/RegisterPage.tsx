import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { register as registerUser } from "../api/auth.api";
import {
  registerSchema,
  type RegisterSchema,
} from "../schema/register.schema";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      preferredLanguage: "ENGLISH",
      role: "COMPANY",
    },
  });

  const onSubmit = async (values: RegisterSchema) => {
    try {
      setLoading(true);
      setError("");

      await registerUser(values);

      navigate("/login");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ??
          "Unable to create account"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold">
          Create Account
        </h1>

        <p className="mt-2 text-slate-500">
          Join FleetBridge
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
        >
          <input
            {...register("name")}
            placeholder="Full Name"
            className="w-full rounded-xl border p-3"
          />
          <p className="text-sm text-red-500">
            {errors.name?.message}
          </p>

          <input
            {...register("email")}
            placeholder="Email"
            className="w-full rounded-xl border p-3"
          />
          <p className="text-sm text-red-500">
            {errors.email?.message}
          </p>

          <input
            {...register("phone")}
            placeholder="Phone"
            className="w-full rounded-xl border p-3"
          />
          <p className="text-sm text-red-500">
            {errors.phone?.message}
          </p>

          <input
            type="password"
            {...register("password")}
            placeholder="Password"
            className="w-full rounded-xl border p-3"
          />
          <p className="text-sm text-red-500">
            {errors.password?.message}
          </p>

          <select
            {...register("role")}
            className="w-full rounded-xl border p-3"
          >
            <option value="COMPANY">Company</option>
            <option value="VENDOR">Fleet Owner</option>
            <option value="DRIVER">Driver</option>
          </select>

          <select
            {...register("preferredLanguage")}
            className="w-full rounded-xl border p-3"
          >
            <option value="ENGLISH">English</option>
            <option value="HINDI">Hindi</option>
            <option value="MARATHI">Marathi</option>
          </select>

          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-red-600">
              {error}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}