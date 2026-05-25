import { useEffect, useState } from "react";
import AppShell from "../components/AppShell/AppShell";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import { integrationService } from "../services/integrationService";

export default function Integrations() {
  const [providers, setProviders] = useState([]);
  const [message, setMessage] = useState("");
  const [loadingProvider, setLoadingProvider] = useState("");

  useEffect(() => {
    integrationService.status().then(setProviders).catch(() => setProviders([]));
  }, []);

  const connect = async (provider) => {
    setLoadingProvider(provider);
    setMessage("");

    try {
      const result = await integrationService.startOAuth(provider);

      if (result.url?.startsWith("http")) {
        window.location.href = result.url;
        return;
      }

      setMessage(result.message || `${provider.replace("-", " ")} OAuth is not configured yet.`);
    } catch (error) {
      setMessage(error.response?.data?.error?.message || "Could not start OAuth connection.");
    } finally {
      setLoadingProvider("");
    }
  };

  return (
    <ProtectedRoute>
      <AppShell title="Integrations">
        {message && (
          <div className="mb-4 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {message}
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {providers.map((provider) => (
            <section key={provider.provider} className="rounded border border-slate-200 bg-white p-4">
              <h2 className="font-semibold capitalize">{provider.provider.replace("-", " ")}</h2>
              <p className="mt-2 text-sm text-slate-500">{provider.status}</p>
              <button
                onClick={() => connect(provider.provider)}
                disabled={loadingProvider === provider.provider}
                className="mt-4 rounded border border-slate-300 px-3 py-2 text-sm font-medium disabled:opacity-60"
              >
                {loadingProvider === provider.provider ? "Connecting..." : "Connect"}
              </button>
            </section>
          ))}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
