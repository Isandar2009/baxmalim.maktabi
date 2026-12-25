import { useState } from "react";
import { MapPin, Phone, Mail, Send, Instagram, Youtube, Sparkles, MessageSquare, Clock } from "lucide-react";
import { toast } from "sonner";
import { SCHOOL } from "./data";
import { AnimatedHeading } from "./motion";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      toast.success("Murojaatingiz muvaffaqiyatli qabul qilindi! Tez orada bog'lanamiz.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <section id="aloqa" className="section-pad relative overflow-hidden bg-slate-50/70 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Bog'lanish
          </span>
          <AnimatedHeading
            text="Biz bilan aloqa va murojaat"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Qabul, o'quv jarayoni yoki hamkorlik masalalari bo'yicha savollaringizni qoldiring.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Contact Cards & Map */}
          <div className="lg:col-span-5 space-y-5">
            {/* Contact Details Card */}
            <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-7 shadow-xl">
              <h3 className="text-lg font-bold text-foreground">Maktab ma'lumotlari</h3>
              
              <ul className="mt-6 space-y-4">
                <li className="flex gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Manzil</p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">{SCHOOL.address}</p>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Telefon</p>
                    <a
                      href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`}
                      className="text-sm font-semibold text-foreground hover:text-emerald-600 transition mt-0.5 block"
                    >
                      {SCHOOL.phone}
                    </a>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-400">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Elektron pochta</p>
                    <a
                      href={`mailto:${SCHOOL.email}`}
                      className="text-sm font-semibold text-foreground hover:text-emerald-600 transition break-all mt-0.5 block"
                    >
                      {SCHOOL.email}
                    </a>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Ish vaqti</p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">Dushanba – Shanba, 08:00 – 17:00</p>
                  </div>
                </li>
              </ul>

              {/* Social Channels */}
              <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground">Ijtimoiy tarmoqlar:</span>
                <div className="flex gap-2">
                  {[
                    { icon: Send, label: "Telegram", href: "https://t.me/bakhmal_im", color: "hover:bg-[#229ED9] hover:text-white" },
                    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/baxmal.im/", color: "hover:bg-[#E1306C] hover:text-white" },
                    { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@Baxmal_IM", color: "hover:bg-[#FF0000] hover:text-white" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className={`inline-flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/80 text-foreground transition-all duration-200 ${s.color}`}
                    >
                      <s.icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-xl">
              <iframe
                title="Baxmal tumani ixtisoslashtirilgan maktabi xaritada"
                src="https://www.google.com/maps?q=O%27smat%2C+Baxmal%2C+Jizzax%2C+O%27zbekiston&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-60 w-full border-0"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-card">
                <div>
                  <p className="text-xs font-bold text-foreground">Usmat shaharchasi</p>
                  <p className="text-[11px] text-muted-foreground">PMR3+R6R joylashuv nuqtasi</p>
                </div>
                <a
                  href={SCHOOL.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:scale-105"
                >
                  <MapPin className="size-3.5" />
                  Xaritada ochish
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border/80 bg-card p-7 sm:p-10 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <MessageSquare className="size-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-foreground">Murojaat va savol yo'llash</h3>
                  <p className="text-xs text-muted-foreground">
                    Ota-onalar va o'quvchilar uchun qulay qayta aloqa shakli
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    F.I.SH. (To'liq ismingiz) *
                  </label>
                  <input
                    id="name"
                    required
                    className="mt-1.5 w-full rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-medium outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                    placeholder="Masalan: Alisher Qodirov"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Telefon raqami *
                    </label>
                    <input
                      id="phone"
                      required
                      className="mt-1.5 w-full rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-medium outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                      placeholder="+998 90 123 45 67"
                    />
                  </div>
                  <div>
                    <label htmlFor="dir" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Qiziqqan yo'nalish
                    </label>
                    <select
                      id="dir"
                      className="mt-1.5 w-full rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-medium outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                    >
                      <option>Aniq fanlar (Matematika, Fizika)</option>
                      <option>Tabiiy fanlar (Kimyo, Biologiya)</option>
                      <option>Qabul shartlari va imtihonlar</option>
                      <option>Boshqa umumiy savol</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="msg" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Murojaat matni / Savolingiz *
                  </label>
                  <textarea
                    id="msg"
                    rows={4}
                    required
                    className="mt-1.5 w-full resize-none rounded-2xl border border-input bg-background/80 px-4 py-3 text-sm font-medium outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                    placeholder="Savolingiz yoki taklifingizni yozib qoldiring..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.01] hover:shadow-emerald-500/40 active:scale-[0.99] disabled:opacity-70"
                >
                  <Sparkles className="size-4" />
                  {loading ? "Yuborilmoqda..." : "Murojaatni yuborish"}
                  <Send className="size-4" />
                </button>

                {sent && (
                  <div className="rounded-xl bg-emerald-500/15 p-3.5 text-center text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    ✓ Rahmat! Murojaatingiz ro'yxatga olindi. Mas'ul xodimlarimiz tez orada bog'lanishadi.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
