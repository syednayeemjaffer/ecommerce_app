import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { paths } from "@/app/paths";
import { Button } from "@/components/ui/Button";
import { StatusMessage, type Status } from "@/components/ui/StatusMessage";
import { TextField } from "@/components/ui/TextField";
import { authApi } from "@/features/auth/api/authApi";
import { registerSchema, type RegisterValues } from "@/features/auth/schemas";
import { getErrorMessage } from "@/lib/errors";

export const RegisterForm = () => {
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", address: "", email: "", password: "", otp: "" },
  });

  const sendOtp = async () => {
    const emailIsValid = await trigger("email");
    if (!emailIsValid) return;

    setSendingOtp(true);
    setStatus(null);
    try {
      const result = await authApi.requestRegistrationOtp(getValues("email"));
      setOtpSent(true);
      setStatus({ kind: "success", message: result.message ?? "Verification code sent" });
    } catch (error) {
      setStatus({ kind: "error", message: getErrorMessage(error) });
    } finally {
      setSendingOtp(false);
    }
  };

  const changeEmail = () => {
    setOtpSent(false);
    setValue("otp", "");
    setStatus(null);
  };

  const onSubmit = async (values: RegisterValues) => {
    setStatus(null);
    try {
      await authApi.register(values);
      navigate(paths.login, { replace: true });
    } catch (error) {
      setStatus({ kind: "error", message: getErrorMessage(error) });
    }
  };

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h2 className="text-xl font-semibold">Create an account</h2>
      <p className="mt-1 text-sm text-gray-600">Request an email code, then enter it to register.</p>

      <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit(onSubmit)}>
        <TextField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextField label="Address" autoComplete="street-address" error={errors.address?.message} {...register("address")} />

        <div>
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            readOnly={otpSent}
            error={errors.email?.message}
            {...register("email")}
          />
          {otpSent ? (
            <button type="button" className="mt-2 text-sm font-medium text-blue-700 hover:underline" onClick={changeEmail}>
              Change email
            </button>
          ) : (
            <Button type="button" variant="secondary" className="mt-2" loading={sendingOtp} loadingText="Sending code..." onClick={sendOtp}>
              Send verification code
            </Button>
          )}
        </div>

        {otpSent && (
          <TextField
            label="Verification code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            error={errors.otp?.message}
            {...register("otp")}
          />
        )}

        <TextField label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />

        <StatusMessage status={status} />
        <Button type="submit" fullWidth disabled={!otpSent} loading={isSubmitting} loadingText="Creating account...">
          Register
        </Button>
      </form>
    </section>
  );
};
