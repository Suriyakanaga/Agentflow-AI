import AppShell from "../components/AppShell/AppShell";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import { useAuthStore } from "../store/authStore";

export default function Settings() {
  const user = useAuthStore((state) => state.user);

  return (
    <ProtectedRoute>
      <AppShell title="Settings">
        <section className="rounded border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Profile</h2>
          <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div>
              <dt className="text-slate-500">Name</dt>
              <dd className="font-medium">{user?.name}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Role</dt>
              <dd className="font-medium">{user?.role}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Email</dt>
              <dd className="font-medium">{user?.email}</dd>
            </div>
          </dl>
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
