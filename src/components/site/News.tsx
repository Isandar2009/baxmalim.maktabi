import { ArrowUpRight, Send } from "lucide-react";
import { AnimatedHeading } from "./motion";

export function News() {
  return (
    <section
      id="yangiliklar"
      className="section-pad relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-xl">
          <div className="grid items-center gap-8 p-5 sm:p-8 md:grid-cols-[1fr_280px] lg:p-10">
            <div>
              <span className="glow-badge inline-flex text-[11px] font-bold text-emerald-600 sm:text-xs dark:text-emerald-400">
                Rasmiy kanal
              </span>
              <AnimatedHeading
                text="Yangiliklarni Telegramda kuzatib boring"
                className="mt-3 text-[clamp(1.5rem,6.5vw,2.5rem)] leading-tight font-extrabold"
              />
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                Maktabimizdagi so'nggi yangiliklar, tadbirlar, yutuqlar va qabul e'lonlaridan birinchi bo'lib xabardor bo'ling.
              </p>
              <a
                href="https://t.me/bakhmal_im"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#229ED9] to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Send className="size-4" />
                https://t.me/bakhmal_im
                <ArrowUpRight className="size-4" />
              </a>
            </div>
            <a
              href="https://t.me/bakhmal_im"
              target="_blank"
              rel="noreferrer"
              aria-label="Baxmal ixtisoslashtirilgan maktab Telegram kanalining QR kodini ochish"
              className="mx-auto block w-full max-w-[280px] overflow-hidden rounded-3xl bg-white p-3 shadow-lg ring-1 ring-border transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src="/telegram-qr.png"
                alt="Telegram kanali: @BAKHMAL_IM"
                className="aspect-square size-full rounded-2xl object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
