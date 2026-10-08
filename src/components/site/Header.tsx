import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV, SCHOOL } from "./data";
import logoAsset from "@/assets/maktab-logo.png.asset.json";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/60 backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#bosh-sahifa" className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground p-1 shadow-[0_0_20px_-4px_var(--accent)]">
            <img
              src={logoAsset.url}
              alt="Baxmal tumani ixtisoslashtirilgan maktabi logotipi"
              className="size-11 object-contain brightness-0 invert"
            />
          </span>
          <span className="max-w-[13rem] text-sm leading-tight font-semibold sm:max-w-none sm:text-base">
            {SCHOOL.name}
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#qabul"
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-card transition-transform hover:-translate-y-0.5 sm:inline-flex whitespace-nowrap"
          >
            Qabul portaliga o'tish
            <ArrowUpRight className="size-4" />
          </a>
          <button
            type="button"
            aria-label="Menyu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-border xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 pb-4 xl:hidden">
          <nav className="grid gap-1 pt-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#qabul"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground"
            >
              Qabul portaliga o'tish
              <ArrowUpRight className="size-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
