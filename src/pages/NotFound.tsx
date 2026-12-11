import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <main className="flex min-h-screen items-center justify-center bg-background px-5">
    <div className="text-center">
      <img src="/images/logo-tile.png" alt="" width={56} height={56} className="mx-auto h-14 w-14 rounded-lg" />
      <h1 className="mt-8 text-4xl">No block at this slot</h1>
      <p className="mt-3 text-muted-foreground">The page you asked for does not exist (404).</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild>
          <Link to="/">Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/run">Run a node</Link>
        </Button>
      </div>
    </div>
  </main>
);

export default NotFound;
