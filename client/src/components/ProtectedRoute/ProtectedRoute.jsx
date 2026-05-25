import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuthStore } from "../../store/authStore";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { token, refreshUser } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        await refreshUser();
        setReady(true);
      } catch {
        router.replace("/login");
      }
    };

    checkSession();
  }, [token]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-700">
        Loading...
      </div>
    );
  }

  return children;
}
