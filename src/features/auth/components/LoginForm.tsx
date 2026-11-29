import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store";
import { authService, getAuthErrorMessage } from "../services/authService";
import type { AuthStatus } from "../types";
import { StatusMessage } from "./StatusMessage";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

type LoginValues = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const setAuth = useAuthStore((state) => state.setAuth);
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const submitLogin = async (values: LoginValues) => {
    setStatus(null);
    try {
      const result = await authService.login(values.email, values.password);
      setAuth(result.accessToken, result.user);
      setStatus({ kind: "success", message: `Welcome, ${result.user.name}.` });
      navigate("/account", { replace: true });
    } catch (error) {
      setStatus({ kind: "error", message: getAuthErrorMessage(error) });
    }
  };

  const { errors, isSubmitting } = form.formState;
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="text-xl font-semibold">Log in</h2>
      <p className="mt-1 text-sm text-gray-600">Sign in with your email and password.</p>
      <form className="mt-6 space-y-4" noValidate onSubmit={form.handleSubmit(submitLogin)}>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="login-email">Email</label>
          <input id="login-email" type="email" autoComplete="email" className="w-full rounded-lg border border-gray-300 px-3 py-2" {...form.register("email")} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="login-password">Password</label>
          <input id="login-password" type="password" autoComplete="current-password" className="w-full rounded-lg border border-gray-300 px-3 py-2" {...form.register("password")} />
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>
        <StatusMessage status={status} />
        <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-gray-900 px-4 py-2.5 font-medium text-white hover:bg-gray-800 disabled:opacity-50">{isSubmitting ? "Logging in..." : "Log in"}</button>
      </form>
    </section>
  );
};
