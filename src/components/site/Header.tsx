import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Phone, Sparkles } from "lucide-react";
import { NAV, SCHOOL } from "./data";
import maktabLogo from "@/assets/maktab-logo.png";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/70 bg-white/85 shadow-md shadow-slate-900/5 backdrop-blur-xl dark:bg-slate-950/85"
          : "border-b border-border/40 bg-white/70 backdrop-blur-md dark:bg-slate-950/70"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <a href="#bosh-sahifa" className="group flex items-center gap-3">
          <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-slate-100 p-1.5 shadow-md shadow-emerald-500/10 ring-1 ring-border transition-transform duration-300 group-hover:scale-105">
            <img
              src={maktabLogo}
              alt="Baxmal tumani ixtisoslashtirilgan maktabi logotipi"
              className="size-8 object-contain"
            />
            <span className="absolute -top-1 -right-1 flex size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex size-3 rounded-full bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold tracking-tight text-foreground sm:text-base lg:text-lg">
                Baxmal IM
              </span>
              <span className="hidden rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 sm:inline-block dark:text-emerald-400">
                TOP-24
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-muted-foreground md:block">
              Ixtisoslashtirilgan maktab
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:gap-1.5 lg:flex">
          {NAV.slice(0, 7).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-all hover:bg-slate-100 hover:text-emerald-600 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#faq"
            className="rounded-full px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-all hover:bg-slate-100 hover:text-emerald-600 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
          >
            FAQ
          </a>
          <a
            href="#aloqa"
            className="rounded-full px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-all hover:bg-slate-100 hover:text-emerald-600 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
          >
            Aloqa
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`}
            aria-label="Telefon orqali bog'lanish"
            className="hidden items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3 py-2 text-xs font-semibold text-foreground/80 transition hover:border-emerald-500/40 hover:text-emerald-600 sm:inline-flex"
          >
            <Phone className="size-3.5 text-emerald-500" />
            <span>Aloqa</span>
          </a>

          <a
            href="#qabul"
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-emerald-500/40 active:scale-[0.98]"
          >
            <Sparkles className="size-3.5" />
            <span>Qabul 2026</span>
            <ArrowUpRight className="size-3.5 sm:size-4" />
          </a>

          <button
            type="button"
            aria-label="Menyu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-background transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-border/80 bg-background/95 px-4 pt-3 pb-6 backdrop-blur-2xl lg:hidden animate-in slide-in-from-top-4 duration-200">
          <nav className="grid gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground/80 transition hover:bg-emerald-500/10 hover:text-emerald-600"
              >
                <span>{item.label}</span>
                <span className="text-xs text-muted-foreground/60">→</span>
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2">
              <a
                href="#qabul"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/20"
              >
                <Sparkles className="size-4" />
                Qabul portaliga ariza topshirish
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground"
              >
                <Phone className="size-4 text-emerald-500" />
                {SCHOOL.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
