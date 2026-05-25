import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (event) => {
    event.preventDefault();
    const user = await login(form);
    if (user) router.push("/dashboard");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-slate-500">Access your automation console.</p>
        {error && <p className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <label className="mt-5 block text-sm font-medium">Email</label>
        <input
          className="mt-2 w-full rounded border border-slate-300 px-3 py-2"
          type="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />
        <label className="mt-4 block text-sm font-medium">Password</label>
        <input
          className="mt-2 w-full rounded border border-slate-300 px-3 py-2"
          type="password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          required
        />
        <button disabled={isLoading} className="mt-6 w-full rounded bg-teal-700 px-4 py-2 font-medium text-white disabled:opacity-60">
          {isLoading ? "Signing in..." : "Sign in"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          No account? <Link className="font-medium text-teal-700" href="/register">Create one</Link>
        </p>
      </form>
    </main>
  );
}
