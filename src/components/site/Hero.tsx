import { Award, CalendarCheck, Users, ArrowRight, Trophy } from "lucide-react";
import heroImg from "@/assets/hero-school.jpg";
import { SCHOOL } from "./data";
import { AnimatedHeading, Stagger, StaggerItem, TiltCard } from "./motion";

const highlights = [
  { icon: CalendarCheck, title: "2022-yilda tashkil etilgan", text: "Yosh, ammo tez rivojlanayotgan ixtisoslashtirilgan maktab." },
  { icon: Trophy, title: "Respublika reytingida 24-o'rin", text: "186 ta ixtisoslashtirilgan maktab ichida." },
  { icon: Users, title: "330 o'quvchi & 36 pedagog", text: "Iqtidorli yoshlar va malakali ustozlar jamoasi." },
];

export function Hero() {
  return (
    <section id="bosh-sahifa" className="surface-navy relative overflow-hidden">
      <img
        src={heroImg}
        alt="Baxmal tumani ixtisoslashtirilgan maktabi binosi va o'quvchilari"
        width={1600}
        height={1008}
        className="absolute inset-0 size-full object-cover opacity-25"
      />
      <div aria-hidden className="absolute inset-0 bg-navy-deep/60" />
      <div aria-hidden className="hidden glow-sphere-emerald pointer-events-none absolute -top-32 -left-32 size-[34rem] animate-pulse" />
      <div aria-hidden className="hidden glow-sphere-cyan pointer-events-none absolute -right-32 bottom-0 size-[30rem] animate-pulse" />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
          <Award className="size-4" />
          Jizzax viloyati, Baxmal tumani
        </span>

        <AnimatedHeading as="h1" text={SCHOOL.name} className="mt-6 max-w-4xl text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl" />
        <p className="mt-5 max-w-2xl text-lg text-white/80 sm:text-xl">{SCHOOL.tagline}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#biz-haqimizda"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 shadow-[0_0_30px_-6px_var(--accent)] text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Maktab haqida <ArrowRight className="size-4" />
          </a>
          <a
            href="#qabul"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            Qabul shartlari
          </a>
        </div>

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" delay={0.15}>
          {highlights.map((h) => (
            <StaggerItem key={h.title}><TiltCard
              className="stat-glass h-full rounded-2xl p-5"
            >
              <h.icon className="size-6 text-emerald-soft" />
              <h3 className="mt-4 text-base font-semibold">{h.title}</h3>
              <p className="mt-1.5 text-sm text-white/70">{h.text}</p>
            </TiltCard></StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
