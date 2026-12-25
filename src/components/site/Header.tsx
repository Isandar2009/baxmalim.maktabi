import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone, Sparkles } from "lucide-react";
import { NAV, SCHOOL } from "./data";
import maktabLogo from "@/assets/maktab-logo.png";

const DRAWER_EASE = [0.16, 1, 0.3, 1] as const;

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

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        scrolled || open
          ? "border-b border-border/70 bg-white/90 shadow-md shadow-slate-900/5 backdrop-blur-xl dark:bg-slate-950/90"
          : "border-b border-border/40 bg-white/75 backdrop-blur-md dark:bg-slate-950/75"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Logo & Name */}
        <a href="#bosh-sahifa" onClick={() => setOpen(false)} className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-white to-slate-100 p-1 shadow-md shadow-emerald-500/10 ring-1 ring-border transition-transform duration-300 group-hover:scale-105 sm:size-11 sm:rounded-2xl sm:p-1.5">
            <img
              src={maktabLogo}
              alt="Baxmal tumani ixtisoslashtirilgan maktabi logotipi"
              className="size-7 object-contain sm:size-8"
            />
            <span className="absolute -top-0.5 -right-0.5 flex size-2.5 sm:-top-1 sm:-right-1 sm:size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex size-full rounded-full bg-emerald-500"></span>
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate whitespace-nowrap text-sm font-extrabold tracking-tight text-foreground sm:text-base lg:text-lg">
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
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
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
            className="relative inline-flex items-center gap-1.5 whitespace-nowrap overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-emerald-500/40 active:scale-[0.98] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Sparkles className="size-3.5 shrink-0" />
            <span>Qabul 2026</span>
            <ArrowUpRight className="hidden size-3.5 sm:inline-block sm:size-4" />
          </a>

          <button
            type="button"
            aria-label={open ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background transition-colors hover:bg-secondary active:scale-95 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-backdrop"
            aria-hidden
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: DRAWER_EASE }}
            className="fixed inset-x-0 top-full h-[100dvh] bg-slate-950/45 backdrop-blur-[3px] lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="mobile-drawer"
            id="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: DRAWER_EASE }}
            className="relative z-10 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border/80 bg-background/95 px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobil menyu" className="grid gap-1">
              {NAV.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, delay: 0.03 + idx * 0.025, ease: DRAWER_EASE }}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground/85 transition active:bg-emerald-500/15 hover:bg-emerald-500/10 hover:text-emerald-600"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-muted-foreground/60">→</span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.16, ease: DRAWER_EASE }}
                className="mt-3 flex flex-col gap-2.5 border-t border-border pt-3"
              >
                <a
                  href="#qabul"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/20 active:scale-[0.98]"
                >
                  <Sparkles className="size-4" />
                  Qabul portaliga ariza topshirish
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground active:bg-secondary"
                >
                  <Phone className="size-4 text-emerald-500" />
                  {SCHOOL.phone}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
