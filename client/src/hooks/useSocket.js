import { useEffect, useMemo } from "react";
import { io } from "socket.io-client";
import { useAuthStore } from "../store/authStore";

export const useSocket = () => {
  const token = useAuthStore((state) => state.token);
  const socket = useMemo(() => {
    if (!token) return null;
    return io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000", {
      auth: { token }
    });
  }, [token]);

  useEffect(() => () => socket?.disconnect(), [socket]);

  return socket;
};
