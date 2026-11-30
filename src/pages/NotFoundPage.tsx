import { Link } from "react-router-dom";
import { paths } from "@/app/paths";

const NotFoundPage = () => (
  <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 text-center">
    <h1 className="text-3xl font-bold">Page not found</h1>
    <Link className="mt-4 text-blue-700 hover:underline" to={paths.login}>
      Go to login
    </Link>
  </main>
);

export default NotFoundPage;
