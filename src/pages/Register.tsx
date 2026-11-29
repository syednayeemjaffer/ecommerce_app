import { Link } from "react-router-dom";
import { RegisterForm } from "../features/auth";

const Register = () => (
  <main className="min-h-screen bg-gray-100 px-4 py-10">
    <section className="mx-auto max-w-md">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-2 text-gray-600">Register with your email address.</p>
      </header>
      <RegisterForm />
      <p className="mt-5 text-center text-sm text-gray-600">
        Already have an account? <Link className="font-medium text-blue-700 hover:underline" to="/login">Log in</Link>
      </p>
    </section>
  </main>
);

export default Register;
