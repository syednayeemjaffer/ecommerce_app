import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/features/auth/api/authApi";
import { useAuthStore } from "@/features/auth/store";
import { getErrorMessage } from "@/lib/errors";

const AccountPage = () => {
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async () => {
    setError(null);
    try {
      await authApi.logout();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      clearAuth(); // always log out locally, even if the server call fails
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <section className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
        <p className="mt-2 text-gray-600">{user?.email}</p>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        <Button className="mt-6" onClick={handleLogout}>
          Log out
        </Button>
      </section>
    </main>
  );
};

export default AccountPage;
