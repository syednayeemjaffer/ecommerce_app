import { useEffect, useState } from "react";
import { authApi } from "@/features/auth/api/authApi";
import { useAuthStore } from "@/features/auth/store";
import { refreshAccessToken } from "@/lib/http";

/** On page load, try to log the user back in using the refresh-token cookie. */
export const useRestoreSession = (): boolean => {
  const setUser = useAuthStore((state) => state.setUser);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const restore = async () => {
      try {
        await refreshAccessToken();
        const { user } = await authApi.getCurrentUser();
        if (!cancelled) setUser(user);
      } catch {
        if (!cancelled) clearAuth();
      } finally {
        if (!cancelled) setIsRestoring(false);
      }
    };

    void restore();
    return () => {
      cancelled = true;
    };
  }, [setUser, clearAuth]);

  return isRestoring;
};
