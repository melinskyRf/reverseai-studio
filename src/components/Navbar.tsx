import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = ["Tools", "AI Assistant", "Dashboard", "Docs"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/90 backdrop-blur-lg">
      <div className="container mx-auto flex h-14 items-center justify-between px-6">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-5 w-5 text-primary" />
          <span className="font-mono text-sm font-bold tracking-tight text-primary">
            ReverseAI
          </span>
          <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
            v2.4.0
          </span>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(" ", "-")}`}
              className="font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" className="font-mono text-xs">
            Sign In
          </Button>
          <Button size="sm" className="font-mono text-xs">
            Get Started
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t bg-background px-6 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(" ", "-")}`}
              className="block py-2 font-mono text-xs text-muted-foreground"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <Button variant="ghost" size="sm" className="font-mono text-xs">Sign In</Button>
            <Button size="sm" className="font-mono text-xs">Get Started</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
