import { create } from "zustand";
import { persist } from "zustand/middleware";
import { setAuthToken } from "../services/api";
import { authService } from "../services/authService";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      hydrateToken() {
        setAuthToken(get().token);
      },

      async login(payload) {
        set({ isLoading: true, error: null });
        try {
          const { token, user } = await authService.login(payload);
          setAuthToken(token);
          set({ token, user, isLoading: false });
          return user;
        } catch (error) {
          const message = error.response?.data?.error?.message || (error.request ? "API server is unreachable" : "Login failed");
          set({ error: message, isLoading: false });
          return null;
        }
      },

      async register(payload) {
        set({ isLoading: true, error: null });
        try {
          const { token, user } = await authService.register(payload);
          setAuthToken(token);
          set({ token, user, isLoading: false });
          return user;
        } catch (error) {
          const message = error.response?.data?.error?.message || (error.request ? "API server is unreachable" : "Registration failed");
          set({ error: message, isLoading: false });
          return null;
        }
      },

      async refreshUser() {
        const token = get().token;
        if (!token) return null;
        setAuthToken(token);
        const user = await authService.me();
        set({ user });
        return user;
      },

      logout() {
        setAuthToken(null);
        set({ user: null, token: null, error: null });
      }
    }),
    {
      name: "agentflow-auth",
      partialize: (state) => ({ token: state.token, user: state.user }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) setAuthToken(state.token);
      }
    }
  )
);
