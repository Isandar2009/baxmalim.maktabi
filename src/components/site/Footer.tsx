import { Send, Instagram, Youtube, ArrowUp, ShieldCheck, MapPin, Phone, Mail } from "lucide-react";
import { NAV, SCHOOL } from "./data";
import maktabLogo from "@/assets/maktab-logo.png";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="surface-navy relative overflow-hidden border-t border-white/10 pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-16 sm:pb-12">
      {/* Background glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 size-72 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[90px] sm:-bottom-40 sm:size-[36rem] sm:blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Logo & Mission */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
                <img
                  src={maktabLogo}
                  alt={SCHOOL.name}
                  className="size-9 object-contain"
                />
              </div>
              <div>
                <span className="text-base font-extrabold text-white block">
                  {SCHOOL.name}
                </span>
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="size-3.5" /> Davlat ixtisoslashtirilgan maktabi
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {SCHOOL.tagline} 2022-yilda tashkil etilgan bo'lib, o'quvchilarga xalqaro standartlar asosida ta'lim beradi.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-sm">
              🏆 {SCHOOL.rankText}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Tezkor havolalar
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 sm:mt-4 sm:block sm:space-y-2">
              {NAV.slice(0, 6).map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="inline-block py-1.5 text-xs text-slate-300 transition hover:text-emerald-400 sm:py-0.5"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Socials */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Aloqa va manzil
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>{SCHOOL.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-emerald-400" />
                <a href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`} className="hover:text-emerald-400 transition">
                  {SCHOOL.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-emerald-400" />
                <a href={`mailto:${SCHOOL.email}`} className="hover:text-emerald-400 transition break-all">
                  {SCHOOL.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex gap-2.5">
              {[
                { icon: Send, label: "Telegram", href: "https://t.me/bakhmal_im", hover: "hover:bg-[#229ED9]" },
                { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/baxmal.im/", hover: "hover:bg-[#E1306C]" },
                { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@Baxmal_IM", hover: "hover:bg-[#FF0000]" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className={`inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-200 active:scale-95 ${s.hover}`}
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-slate-400 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
          <p>© {new Date().getFullYear()} {SCHOOL.name}. Barcha huquqlar himoyalangan.</p>
          
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span>Baxmal tumani, Jizzax viloyati</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Yuqoriga qaytish"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition active:scale-95 hover:bg-emerald-500 hover:text-slate-950"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
