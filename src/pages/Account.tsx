import { useState } from "react";
import { authService, getAuthErrorMessage, useAuth } from "../features/auth";

const Account = () => {
  const { user, clearAuth } = useAuth();
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const handleLogout = async () => {
    setLogoutError(null);
    try {
      await authService.logout();
    } catch (error) {
      setLogoutError(getAuthErrorMessage(error));
    } finally {
      clearAuth();
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <section className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
        <p className="mt-2 text-gray-600">{user?.email}</p>
        {logoutError && <p className="mt-4 text-sm text-red-600">{logoutError}</p>}
        <button type="button" onClick={handleLogout} className="mt-6 rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white hover:bg-gray-800">
          Log out
        </button>
      </section>
    </main>
  );
};

export default Account;
