import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

// Landing
import LandingPage from "@/features/landing/pages/LandingPage";

// Auth
import LoginPage from "@/features/auth/pages/LoginPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";

// Dashboard
import DashboardPage from "@/features/dashboard/pages/DashboardPage";

// Vehicles
import VehicleListPage from "@/features/vehicles/pages/VehicleListPage";
import CreateVehiclePage from "@/features/vehicles/pages/CreateVehiclePage";
import VehicleDetailsPage from "@/features/vehicles/pages/VehicleDetailsPage";
import EditVehiclePage from "@/features/vehicles/pages/EditVehiclePage";

// Posts
import PostListPage from "@/features/posts/pages/PostListPage";
import CreatePostPage from "@/features/posts/pages/CreatePostPage";
import PostDetailsPage from "@/features/posts/pages/PostDetailsPage";
import EditPostPage from "@/features/posts/pages/EditPostPage";

// Applications
import MyApplicationsPage from "@/features/applications/pages/MyApplicationsPage";
import ApplicationListPage from "@/features/applications/pages/ApplicationListPage";
import ApplicationDetailsPage from "@/features/applications/pages/ApplicationDetailsPage";

// Contracts
import ContractListPage from "@/features/contracts/pages/ContractListPage";
import ContractDetailsPage from "@/features/contracts/pages/ContractDetailsPage";
import CreateContractPage from "@/features/contracts/pages/CreateContractPage";

// Notifications
import NotificationPage from "@/features/notifications/pages/NotificationPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          {/* Vehicles */}
          <Route
            path="/vehicles"
            element={<VehicleListPage />}
          />

          <Route
            path="/vehicles/new"
            element={<CreateVehiclePage />}
          />

          <Route
            path="/vehicles/:id"
            element={<VehicleDetailsPage />}
          />

          <Route
            path="/vehicles/:id/edit"
            element={<EditVehiclePage />}
          />

          {/* Posts */}
          <Route
            path="/posts"
            element={<PostListPage />}
          />

          <Route
            path="/posts/new"
            element={<CreatePostPage />}
          />

          <Route
            path="/posts/:id"
            element={<PostDetailsPage />}
          />

          <Route
            path="/posts/:id/edit"
            element={<EditPostPage />}
          />

          {/* Applications */}
          <Route
            path="/applications/my"
            element={<MyApplicationsPage />}
          />

          <Route
            path="/posts/:postId/applications"
            element={<ApplicationListPage />}
          />

          <Route
            path="/applications/:id"
            element={<ApplicationDetailsPage />}
          />

          {/* Contracts */}
          <Route
            path="/contracts"
            element={<ContractListPage />}
          />

          <Route
            path="/contracts/create"
            element={<CreateContractPage />}
          />

          <Route
            path="/contracts/:contractId"
            element={<ContractDetailsPage />}
          />

          {/* Notifications */}
          <Route
            path="/notifications"
            element={<NotificationPage />}
          />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}