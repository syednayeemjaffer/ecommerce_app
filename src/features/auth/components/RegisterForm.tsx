import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { authService, getAuthErrorMessage } from "../services/authService";
import type { AuthStatus } from "../types";
import { StatusMessage } from "./StatusMessage";

const registerSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  address: z.string().max(250, "Address must be 250 characters or fewer"),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(12, "Password must be at least 12 characters").refine(
    (password) => new TextEncoder().encode(password).length <= 72,
    "Password must be no more than 72 bytes",
  ),
  otp: z.string().regex(/^\d{6}$/, "Enter the six-digit code"),
});

type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterForm = () => {
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", address: "", email: "", password: "", otp: "" },
  });

  const sendOtp = async () => {
    if (!(await form.trigger("email"))) return;
    setSendingOtp(true);
    setStatus(null);
    try {
      const result = await authService.requestRegistrationOtp(form.getValues("email"));
      setOtpSent(true);
      setStatus({ kind: "success", message: result.message ?? "Verification code sent" });
    } catch (error) {
      setStatus({ kind: "error", message: getAuthErrorMessage(error) });
    } finally {
      setSendingOtp(false);
    }
  };

  const submitRegistration = async (values: RegisterValues) => {
    setStatus(null);
    try {
      const result = await authService.register(values);
      setStatus({ kind: "success", message: result.message ?? "Account created. You can now log in." });
      form.reset();
      setOtpSent(false);
      navigate("/login", { replace: true });
    } catch (error) {
      setStatus({ kind: "error", message: getAuthErrorMessage(error) });
    }
  };

  const { errors, isSubmitting } = form.formState;

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="text-xl font-semibold">Create an account</h2>
      <p className="mt-1 text-sm text-gray-600">Request an email code, then enter it to register.</p>
      <form className="mt-6 space-y-4" noValidate onSubmit={form.handleSubmit(submitRegistration)}>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="name">Name</label>
          <input id="name" autoComplete="name" className="w-full rounded-lg border border-gray-300 px-3 py-2" {...form.register("name")} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="address">Address</label>
          <input id="address" autoComplete="street-address" className="w-full rounded-lg border border-gray-300 px-3 py-2" {...form.register("address")} />
          {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="register-email">Email</label>
          <input id="register-email" type="email" autoComplete="email" readOnly={otpSent} className="w-full rounded-lg border border-gray-300 px-3 py-2 read-only:bg-gray-100" {...form.register("email")} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          {otpSent ? (
            <button type="button" className="mt-2 text-sm font-medium text-blue-700 hover:underline" onClick={() => { setOtpSent(false); form.setValue("otp", ""); setStatus(null); }}>Change email</button>
          ) : (
            <button type="button" disabled={sendingOtp} className="mt-2 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium hover:bg-gray-200 disabled:opacity-50" onClick={sendOtp}>{sendingOtp ? "Sending code..." : "Send verification code"}</button>
          )}
        </div>
        {otpSent && (
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="otp">Verification code</label>
            <input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="w-full rounded-lg border border-gray-300 px-3 py-2" {...form.register("otp")} />
            {errors.otp && <p className="mt-1 text-sm text-red-600">{errors.otp.message}</p>}
          </div>
        )}
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="register-password">Password</label>
          <input id="register-password" type="password" autoComplete="new-password" className="w-full rounded-lg border border-gray-300 px-3 py-2" {...form.register("password")} />
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>
        <StatusMessage status={status} />
        <button type="submit" disabled={!otpSent || isSubmitting} className="w-full rounded-lg bg-blue-700 px-4 py-2.5 font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50">{isSubmitting ? "Creating account..." : "Register"}</button>
      </form>
    </section>
  );
};
