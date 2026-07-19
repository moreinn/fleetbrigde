import ApplicationCard from "../components/ApplicationCard";

import {
  useMyApplications,
} from "../hooks/useApplications";

export default function MyApplicationsPage() {
  const {
    data,
    isLoading,
    isError,
  } = useMyApplications();

  if (isLoading)
    return <div className="p-6">Loading...</div>;

  if (isError)
    return (
      <div className="p-6">
        Failed to load applications.
      </div>
    );

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">
        My Applications
      </h1>

      {data?.length === 0 && (
        <p>No applications found.</p>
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