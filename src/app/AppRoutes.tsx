import { Navigate, Route, Routes } from "react-router-dom";
import { GuestRoute } from "@/app/guards/GuestRoute";
import { ProtectedRoute } from "@/app/guards/ProtectedRoute";
import { paths } from "@/app/paths";
import AccountPage from "@/pages/AccountPage";
import LoginPage from "@/pages/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import RegisterPage from "@/pages/RegisterPage";

export const AppRoutes = () => (
  <Routes>
    <Route path={paths.home} element={<Navigate to={paths.login} replace />} />

    {/* Only for logged-out users */}
    <Route element={<GuestRoute />}>
      <Route path={paths.login} element={<LoginPage />} />
      <Route path={paths.register} element={<RegisterPage />} />
    </Route>

    {/* Only for logged-in users */}
    <Route element={<ProtectedRoute />}>
      <Route path={paths.account} element={<AccountPage />} />
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);
