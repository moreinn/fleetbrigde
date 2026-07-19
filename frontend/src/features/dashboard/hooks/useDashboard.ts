import { useQuery } from "@tanstack/react-query";

import useAuthStore from "@/store/authStore";
import { getDashboard } from "../api/dashboard.api";

export default function useDashboard() {
  const user = useAuthStore((state) => state.user);

  return useQuery({
    queryKey: ["dashboard", user?.role],

    queryFn: () => getDashboard(user!.role),

    enabled: !!user?.role,
  });
}