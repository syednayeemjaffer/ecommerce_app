import { useEffect, useState } from "react";
import { authService, useAuth } from "./features/auth";
import { refreshAccessTokenOnce } from "./lib/apiClient";
import { AppRoutes } from "./routes/AppRoutes";

const App = () => {
  const { setUser, clearAuth } = useAuth();
  const [restoringSession, setRestoringSession] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      try {
        const accessToken = await refreshAccessTokenOnce();
        const result = await authService.getCurrentUser(accessToken);
        if (!cancelled) setUser(result.user);
      } catch {
        if (!cancelled) clearAuth();
      } finally {
        if (!cancelled) setRestoringSession(false);
      }
    };

    void restoreSession();
    return () => {
      cancelled = true;
    };
  }, [clearAuth, setUser]);

  if (restoringSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-gray-600">Checking your session...</p>
      </main>
    );
  }

  return <AppRoutes />;
};

export default App;
