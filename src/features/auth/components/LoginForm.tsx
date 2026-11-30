import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { StatusMessage, type Status } from "@/components/ui/StatusMessage";
import { TextField } from "@/components/ui/TextField";
import { authApi } from "@/features/auth/api/authApi";
import { loginSchema, type LoginValues } from "@/features/auth/schemas";
import { useAuthStore } from "@/features/auth/store";
import { getErrorMessage } from "@/lib/errors";

export const LoginForm = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const [status, setStatus] = useState<Status | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // After setAuth, GuestRoute redirects the user automatically.
  const onSubmit = async ({ email, password }: LoginValues) => {
    setStatus(null);
    try {
      const { accessToken, user } = await authApi.login(email, password);
      setAuth(accessToken, user);
    } catch (error) {
      setStatus({ kind: "error", message: getErrorMessage(error) });
    }
  };

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="text-xl font-semibold">Log in</h2>
      <p className="mt-1 text-sm text-gray-600">
        Sign in with your email and password.
      </p>

      <form
        className="mt-6 space-y-4"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <StatusMessage status={status} />
        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          loadingText="Logging in..."
        >
          Log in
        </Button>
      </form>
    </section>
  );
};
