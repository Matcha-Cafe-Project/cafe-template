import { Link } from "react-router";

import { Button } from "../components/ui/button.tsx";

export const NotFound = () => (
  <div className="flex flex-col items-center gap-4 py-16 text-center">
    <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
    <Link to="/">
      <Button variant="secondary">Go home</Button>
    </Link>
  </div>
);
