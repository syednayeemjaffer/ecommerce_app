import { Navigate, Route, Routes } from "react-router-dom";
import Account from "../pages/Account";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Register from "../pages/Register";
import { ProtectedRoute } from "./ProtectedRoute";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/account" element={<Account />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
);
