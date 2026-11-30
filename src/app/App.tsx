import { AppRoutes } from "@/app/AppRoutes";
import { useRestoreSession } from "@/features/auth/hooks/useRestoreSession";

export const App = () => {
  const isRestoring = useRestoreSession();

  if (isRestoring) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-gray-600">Checking your session...</p>
      </main>
    );
  }

  return <AppRoutes />;
};
