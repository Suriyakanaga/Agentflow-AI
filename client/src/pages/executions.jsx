import { useEffect, useState } from "react";
import AppShell from "../components/AppShell/AppShell";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import { executionService } from "../services/executionService";

export default function Executions() {
  const [executions, setExecutions] = useState([]);

  useEffect(() => {
    executionService.list().then(setExecutions).catch(() => setExecutions([]));
  }, []);

  return (
    <ProtectedRoute>
      <AppShell title="Executions">
        <div className="overflow-hidden rounded border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Workflow</th>
                <th className="px-4 py-3">Retries</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {executions.map((execution) => (
                <tr key={execution._id} className="border-t border-slate-200">
                  <td className="px-4 py-3 font-medium">{execution.status}</td>
                  <td className="px-4 py-3">{execution.workflow}</td>
                  <td className="px-4 py-3">{execution.retryCount}</td>
                  <td className="px-4 py-3">{new Date(execution.createdAt).toLocaleString()}</td>
                </tr>
              ))}
              {!executions.length && (
                <tr>
                  <td colSpan="4" className="px-4 py-8 text-center text-slate-500">No executions yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
