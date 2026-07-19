import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  useUpdateApplicationStatus,
  useWithdrawApplication,
} from "../hooks/useApplications";

export default function ApplicationDetailsPage() {
  const navigate = useNavigate();

  const location = useLocation();

  const application = location.state?.application;

  const updateStatus = useUpdateApplicationStatus();

  const withdraw = useWithdrawApplication();

  const [loading, setLoading] = useState(false);

  if (!application) {
    return (
      <div className="p-6">
        Application not found.
      </div>
    );
  }

  async function handleStatus(
    status: "SHORTLISTED" | "ACCEPTED" | "REJECTED"
  ) {
    setLoading(true);

    try {
      await updateStatus.mutateAsync({
        applicationId: application.id,
        payload: {
          status,
        },
      });

      navigate(-1);
    } finally {
      setLoading(false);
    }
  }

  async function handleWithdraw() {
    if (!window.confirm("Withdraw this application?")) {
      return;
    }

    setLoading(true);

    try {
      await withdraw.mutateAsync(application.id);

      navigate("/applications/my");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">
          Application Details
        </h1>

        <div className="mt-6 space-y-3">
          <p>
            <strong>Status:</strong>{" "}
            {application.status}
          </p>

          <p>
            <strong>Post:</strong>{" "}
            {application.postId}
          </p>

          <p>
            <strong>Applicant:</strong>{" "}
            {application.applicantUserId}
          </p>

          <p>
            <strong>Budget:</strong> ₹
            {application.proposedBudget ?? "-"}
          </p>

          <p>
            <strong>Vehicle:</strong>{" "}
            {application.vehicleId ?? "-"}
          </p>

          <p>
            <strong>Message:</strong>
          </p>

          <div className="rounded bg-gray-100 p-4">
            {application.message || "-"}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => handleStatus("SHORTLISTED")}
            disabled={loading}
            className="rounded bg-yellow-500 px-4 py-2 text-white"
          >
            Shortlist
          </button>

          <button
            onClick={() => handleStatus("ACCEPTED")}
            disabled={loading}
            className="rounded bg-green-600 px-4 py-2 text-white"
          >
            Accept
          </button>

          <button
            onClick={() => handleStatus("REJECTED")}
            disabled={loading}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Reject
          </button>

          <button
            onClick={handleWithdraw}
            disabled={loading}
            className="rounded border px-4 py-2"
          >
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
}