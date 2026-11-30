import { Navigate, Outlet, useLocation } from "react-router-dom";
import { paths } from "@/app/paths";
import { useAuthStore } from "@/features/auth/store";

export const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken && state.user));
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={paths.login} replace state={{ from: location }} />;
  }
  return <Outlet />;
};
