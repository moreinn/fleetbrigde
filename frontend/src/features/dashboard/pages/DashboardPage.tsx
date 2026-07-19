import { Link } from "react-router-dom";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <Link
        to="/vehicles/new"
        className="rounded-lg bg-blue-600 px-5 py-3 text-white"
      >
        Add Vehicle
      </Link>
    </div>
  );
}