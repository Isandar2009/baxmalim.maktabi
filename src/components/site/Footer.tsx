import { GraduationCap, Send, Instagram, Youtube } from "lucide-react";
import { NAV, SCHOOL } from "./data";

export function Footer() {
  return (
    <footer className="surface-navy">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10">
                <GraduationCap className="size-6" />
              </span>
              <span className="text-sm font-semibold">{SCHOOL.name}</span>
            </div>
            <p className="mt-4 text-sm text-white/70">{SCHOOL.tagline}</p>
            <p className="mt-3 text-sm text-white/60">{SCHOOL.rankText}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase">Tezkor havolalar</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-sm text-white/70 hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest uppercase">Aloqa</h3>
            <p className="mt-4 text-sm text-white/70">{SCHOOL.address}</p>
            <p className="text-sm text-white/70">{SCHOOL.phone}</p>
            <p className="text-sm break-all text-white/70">{SCHOOL.email}</p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Send, label: "Telegram", href: "https://t.me/bakhmal_im" },
                { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/baxmal.im/" },
                { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@Baxmal_IM" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SCHOOL.name}. Barcha huquqlar himoyalangan.</p>
          <p>Sayt maktab IT jamoasi tomonidan ishlab chiqildi.</p>
        </div>
      </div>
    </footer>
  );
}
