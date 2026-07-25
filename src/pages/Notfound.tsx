import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <Seo
        title="Page Not Found | Velroxindustries"
        description="The page you're looking for doesn't exist."
        path="/404"
        noindex
      />
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-zinc-600">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="text-red-700 underline">
        Back to homepage
      </Link>
    </main>
  );
}