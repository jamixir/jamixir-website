import { useState } from "react";
import { Link } from "react-router-dom";
import { Github, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";
import { links } from "@/data/site";

const items = [
  { label: "What is JAM", to: "/#jam" },
  { label: "Speed", to: "/#speed" },
  { label: "DOOM", to: "/#doom" },
  { label: "SDK", to: "/#sdk" },
  { label: "Roadmap", to: "/#roadmap" },
];

const more = [
  { label: "Gray Paper", to: "/#code" },
  { label: "Architecture", to: "/#architecture" },
  { label: "Ecosystem", to: "/#ecosystem" },
  { label: "Team", to: "/#team" },
];

export const SkipLink = () => (
  <a
    href="#main"
    className="fixed left-3 top-3 z-[60] -translate-y-24 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-transform focus:translate-y-0"
  >
    Skip to content
  </a>
);

export const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <nav aria-label="Main" className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="-ml-1 flex min-h-11 items-center gap-2.5 rounded-md px-1">
          <img src="/images/logo-tile.png" alt="" width={32} height={32} className="h-8 w-8 rounded-md" />
          <span className="text-[19px] font-semibold tracking-tight">jamixir</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex min-h-11 items-center rounded-md px-3 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild className="hidden sm:inline-flex">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="Jamixir on GitHub">
              <Github className="!size-5" />
            </a>
          </Button>
          <ThemeToggle />
          <Button asChild size="sm" className="ml-2 hidden h-10 px-4 sm:inline-flex">
            <Link to="/run">Run a node</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="!size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="mb-4 text-left font-sans text-base">jamixir</SheetTitle>
              <div className="flex flex-col">
                {[...items, ...more].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center border-b border-border text-base text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/run"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center border-b border-border text-base font-medium text-primary"
                >
                  Run a node
                </Link>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center border-b border-border text-base text-muted-foreground hover:text-foreground"
                >
                  GitHub
                </a>
                <a
                  href={links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center text-base text-muted-foreground hover:text-foreground"
                >
                  Telegram
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};
