import AppShell from "../components/AppShell/AppShell";
import MetricGrid from "../components/MetricGrid/MetricGrid";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";

const metrics = [
  { label: "Total workflows", value: "0", detail: "Ready for Phase 2 CRUD" },
  { label: "Active executions", value: "0", detail: "Socket events connect in Phase 6" },
  { label: "Success rate", value: "0%", detail: "Based on completed runs" },
  { label: "Connected apps", value: "0", detail: "OAuth arrives in Phase 5" }
];

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <AppShell title="Dashboard">
        <MetricGrid metrics={metrics} />
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <section className="rounded border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">Recent workflows</h2>
            <p className="mt-3 text-sm text-slate-500">Workflow summaries will appear here after Phase 2.</p>
          </section>
          <section className="rounded border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">AI activity</h2>
            <p className="mt-3 text-sm text-slate-500">Agent reasoning and execution events will stream here.</p>
          </section>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
