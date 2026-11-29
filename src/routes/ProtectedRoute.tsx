import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth";

export const ProtectedRoute = () => {
  const { accessToken, user } = useAuth();
  const location = useLocation();

  if (!accessToken || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};
