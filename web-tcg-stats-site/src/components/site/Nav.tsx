import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Ball } from "@/components/site/Ball";
import { GameSwitch } from "@/components/site/GameSwitch";

// Features and Events share the Features page (Events deep-links to its events section),
// so active state is computed here instead of from the route alone.
const LINKS = [
  { to: "/features", label: "Features" },
  { to: "/players", label: "Players" },
  { to: "/features", label: "Events", hash: "events" },
] as const;

function linkClasses(active: boolean): string {
  return active
    ? "rounded-full bg-flame px-4 py-2 text-base font-semibold text-white"
    : "rounded-full px-4 py-2 text-base font-semibold text-ink transition-colors hover:text-flame";
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });

  const isActive = (label: string): boolean => {
    if (label === "Features") return pathname === "/features" && hash !== "events";
    if (label === "Events") return pathname === "/features" && hash === "events";
    return pathname === `/${label.toLowerCase()}`;
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="TCG Stats home">
          <Ball className="h-8 w-8 sm:h-9 sm:w-9" />
          <span className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">TCG Stats</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} {...("hash" in l ? { hash: l.hash } : {})} className={linkClasses(isActive(l.label))}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="h-8 w-px bg-hairline" aria-hidden="true" />
          <GameSwitch />
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-hairline bg-cream px-4 pb-5 pt-2 md:hidden" aria-label="Mobile">
          <div className="flex flex-col items-stretch gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                {...("hash" in l ? { hash: l.hash } : {})}
                onClick={() => setOpen(false)}
                className={linkClasses(isActive(l.label))}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex justify-center">
            <GameSwitch />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
