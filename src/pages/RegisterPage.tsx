import { Link } from "react-router-dom";
import { paths } from "@/app/paths";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

const RegisterPage = () => (
  <AuthLayout
    title="Create your account"
    subtitle="Register with your email address."
    footer={
      <>
        Already have an account?{" "}
        <Link className="font-medium text-blue-700 hover:underline" to={paths.login}>
          Log in
        </Link>
      </>
    }
  >
    <RegisterForm />
  </AuthLayout>
);

export default RegisterPage;
