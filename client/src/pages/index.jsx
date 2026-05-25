import { useRouter } from "next/router";
import { useEffect } from "react";
import { GitBranch, ShieldCheck, Zap } from "lucide-react";
import { useAuthStore } from "../store/authStore";

export default function Home() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (token) router.replace("/dashboard");
  }, [token]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-300">Agentic operations automation</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">Agentflow_AI</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Describe an operation in plain English, generate a workflow graph, and run it through planner,
            execution, validation, recovery, and monitoring agents.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => router.push("/register")} className="rounded bg-teal-500 px-5 py-3 font-medium text-slate-950">
              Create account
            </button>
            <button onClick={() => router.push("/login")} className="rounded border border-slate-600 px-5 py-3 font-medium">
              Sign in
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { icon: GitBranch, title: "Prompt to graph", text: "Generate named nodes, edges, positions, and runnable configuration." },
            { icon: Zap, title: "Agent execution", text: "Run every workflow through a fixed multi-agent chain with live events." },
            { icon: ShieldCheck, title: "Auditable operations", text: "Persist execution snapshots, logs, notifications, and credential-safe failures." }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <section key={item.title} className="rounded border border-slate-800 bg-slate-900 p-5">
                <Icon className="h-5 w-5 text-teal-300" />
                <h2 className="mt-4 font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
