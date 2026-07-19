import useAuthStore from "@/store/authStore";

export default function Topbar() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm">
      <h2 className="text-xl font-semibold">
        Welcome{user?.name ? `, ${user.name}` : ""}
      </h2>

      <div className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
        {user?.role ?? "User"}
      </div>
    </header>
  );
}