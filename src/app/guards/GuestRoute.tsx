import { Navigate, Outlet, useLocation, type Location } from "react-router-dom";
import { paths } from "@/app/paths";
import { useAuthStore } from "@/features/auth/store";

export const GuestRoute = () => {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken && state.user));
  const location = useLocation();

  if (isAuthenticated) {
    // Send the user back to where they came from, or to the account page.
    const from = (location.state as { from?: Location } | null)?.from?.pathname;
    return <Navigate to={from ?? paths.account} replace />;
  }
  return <Outlet />;
};
