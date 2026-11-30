import { Link } from "react-router-dom";
import { paths } from "@/app/paths";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

const LoginPage = () => (
  <AuthLayout
    title="Welcome back"
    subtitle="Log in to your ecommerce account."
    footer={
      <>
        New here?{" "}
        <Link className="font-medium text-blue-700 hover:underline" to={paths.register}>
          Create an account
        </Link>
      </>
    }
  >
    <LoginForm />
  </AuthLayout>
);

export default LoginPage;
