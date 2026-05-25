import Link from "next/link";
import { useRouter } from "next/router";
import { Bell, GitBranch, Home, LogOut, Plug, Settings, Zap } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/workflows/builder", label: "Builder", icon: GitBranch },
  { href: "/executions", label: "Executions", icon: Zap },
  { href: "/integrations", label: "Integrations", icon: Plug },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function AppShell({ children, title = "Agentflow_AI" }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white px-4 py-5 lg:block">
        <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded bg-teal-700 text-white">A</span>
          Agentflow_AI
        </Link>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded px-3 py-2 text-sm font-medium ${
                  active ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold">{title}</h1>
              <p className="text-sm text-slate-500">{user?.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 hover:bg-slate-100" title="Notifications">
                <Bell className="h-4 w-4" />
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 hover:bg-slate-100"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
