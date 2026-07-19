import type { Application } from "../types/application.types";

interface Props {
  application: Application;
}

export default function ApplicationCard({
  application,
}: Props) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">
          {application.id}
        </h2>

        <span className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-700">
          {application.status}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm">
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
      </div>

      {application.message && (
        <div className="mt-4 rounded-lg bg-gray-100 p-3">
          {application.message}
        </div>
      )}
    </div>
  );
}