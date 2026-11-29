import { Link } from "react-router-dom";
import { LoginForm } from "../features/auth";

const Login = () => (
  <main className="min-h-screen bg-gray-100 px-4 py-10">
    <section className="mx-auto max-w-md">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-gray-600">Log in to your ecommerce account.</p>
      </header>
      <LoginForm />
      <p className="mt-5 text-center text-sm text-gray-600">
        New here? <Link className="font-medium text-blue-700 hover:underline" to="/register">Create an account</Link>
      </p>
    </section>
  </main>
);

export default Login;
