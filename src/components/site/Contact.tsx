import { useState } from "react";
import { MapPin, Phone, Mail, Send, Instagram, Youtube } from "lucide-react";
import { toast } from "sonner";
import { SCHOOL } from "./data";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="aloqa" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Aloqa</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Biz bilan bog'laning</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Manzil</p>
                    <p className="text-sm text-muted-foreground">{SCHOOL.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Telefon</p>
                    <a href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-accent">
                      {SCHOOL.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Elektron pochta</p>
                    <a href={`mailto:${SCHOOL.email}`} className="text-sm break-all text-muted-foreground hover:text-accent">
                      {SCHOOL.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex gap-3">
                {[
                  { icon: Send, label: "Telegram", href: "https://t.me/" },
                  { icon: Instagram, label: "Instagram", href: "https://instagram.com/" },
                  { icon: Youtube, label: "YouTube", href: "https://youtube.com/" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <s.icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card">
              <iframe
                title="Baxmal tumani ixtisoslashtirilgan maktabi xaritada"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3056.234!2d68.390833!3d39.802083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b3400d77f88421%3A0x8ac1f30d075841b1!2sBaxmal%20tumani%20ixtisoslashtirilgan%20maktabi!5e0!3m2!1suz!2s!4v1700000000000!5m2!1suz!2s"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <p className="text-sm text-muted-foreground">
                  Usmat shaharchasi, Baxmal tumani
                </p>
                <a
                  href={SCHOOL.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
                >
                  <MapPin className="size-4" />
                  Xaritada ochish
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              toast.success("Murojaatingiz qabul qilindi. Tez orada bog'lanamiz!");
              (e.target as HTMLFormElement).reset();
            }}
            className="rounded-3xl border border-border bg-card p-6 sm:p-8"
          >
            <h3 className="text-xl font-semibold">Murojaat qoldirish</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Ota-onalar va o'quvchilar uchun savol-javob shakli.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  F.I.SH.
                </label>
                <input
                  id="name"
                  required
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Ismingizni kiriting"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="text-sm font-medium">
                    Telefon
                  </label>
                  <input
                    id="phone"
                    required
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    placeholder="+998 __ ___ __ __"
                  />
                </div>
                <div>
                  <label htmlFor="dir" className="text-sm font-medium">
                    Yo'nalish
                  </label>
                  <select
                    id="dir"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option>Aniq fanlar (Matematika, Fizika)</option>
                    <option>Tabiiy fanlar (Kimyo, Biologiya)</option>
                    <option>Boshqa savol</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="msg" className="text-sm font-medium">
                  Xabar
                </label>
                <textarea
                  id="msg"
                  rows={5}
                  required
                  className="mt-1.5 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Savolingizni yozib qoldiring"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                Yuborish
                <Send className="size-4" />
              </button>
              {sent && (
                <p className="text-sm text-accent">
                  Rahmat! Murojaatingiz ro'yxatga olindi.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
