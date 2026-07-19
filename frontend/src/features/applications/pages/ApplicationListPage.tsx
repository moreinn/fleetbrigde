import { useParams } from "react-router-dom";

import ApplicationCard from "../components/ApplicationCard";

import {
  usePostApplications,
} from "../hooks/useApplications";

export default function ApplicationListPage() {
  const { postId = "" } = useParams();

  const {
    data,
    isLoading,
    isError,
  } = usePostApplications(postId);

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  if (isError) {
    return (
      <div className="p-6">
        Failed to load applications.
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">
        Applications
      </h1>

      {data?.length === 0 && (
        <div>No applications received.</div>
      )}

      <div className="grid gap-6">
        {data?.map((application) => (
          <ApplicationCard
            key={application.id}
            application={application}
          />
        ))}
      </div>
    </div>
  );
}