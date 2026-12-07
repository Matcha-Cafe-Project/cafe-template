import { Link } from "react-router";

export const NotFound = () => (
  <div className="flex flex-col items-center gap-4 py-16 text-center">
    <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
    <Link to="/" className="text-sm font-medium underline underline-offset-4">
      Go home
    </Link>
  </div>
);
