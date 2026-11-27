import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl font-extrabold text-forest">Page not found</h1>
      <p className="max-w-sm text-ink/70">That address doesn't exist. Head back home and try again.</p>
      <Button asChild><Link to="/">Go to home</Link></Button>
    </div>
  );
}
