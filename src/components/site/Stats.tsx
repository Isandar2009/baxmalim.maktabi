import { GraduationCap, Users } from "lucide-react";
import { STUDENT_STATS, TEACHER_STATS } from "./data";
import { AnimatedHeading, Parallax, Stagger, StaggerItem, TiltCard } from "./motion";
import { CountUp } from "./CountUp";

function StatCard({
  title,
  subtitle,
  icon: Icon,
  items,
}: {
  title: string;
  subtitle: string;
  icon: typeof Users;
  items: { value: string; label: string }[];
}) {
  return (
    <TiltCard className="stat-glass h-full rounded-3xl p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/40 shadow-[0_0_24px_-4px_var(--accent)]">
          <Icon className="size-6" />
        </span>
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      <Stagger className="mt-7 grid grid-cols-2 gap-3" delay={0.08}>
        {items.map((item, i) => (
          <StaggerItem
            key={item.label}
            className={i === 0 ? "stat-glass col-span-2 rounded-2xl p-5" : "stat-glass rounded-2xl p-4"}
          >
            <p className="font-display text-3xl font-bold sm:text-4xl">
              <CountUp value={item.value} className="text-gradient-vivid" />
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">{item.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </TiltCard>
  );
}

export function Stats() {
  return (
    <section id="statistika" className="section-pad relative overflow-hidden bg-secondary/40">
      <Parallax speed={120} className="pointer-events-none absolute -top-20 -left-24">
        <div className="hidden glow-sphere-emerald size-[28rem]" />
      </Parallax>
      <Parallax speed={-100} className="pointer-events-none absolute -right-24 bottom-0">
        <div className="hidden glow-sphere-cyan size-[26rem]" />
      </Parallax>
      <Parallax speed={80} className="pointer-events-none absolute -top-10 right-6 opacity-10">
        <GraduationCap className="size-40 text-accent" />
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="glow-badge text-xs font-semibold tracking-widest text-accent uppercase">Statistika</p>
        <AnimatedHeading text="Maktab ko'rsatkichlari" className="mt-3 text-3xl font-bold sm:text-4xl" />
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Pedagoglar va o'quvchilarimizning tasdiqlangan natijalari — sertifikatlar, toifalar va
          bitiruvchilar bo'yicha aniq raqamlar.
        </p>

        <Stagger className="mt-10 grid gap-6 lg:grid-cols-2" delay={0.18}>
          <StaggerItem from="left">
            <StatCard title="Pedagoglar" subtitle="Malaka va sertifikatlar bo'yicha" icon={Users} items={TEACHER_STATS} />
          </StaggerItem>
          <StaggerItem from="right">
            <StatCard title="O'quvchilar" subtitle="Natijalar va sertifikatlar bo'yicha" icon={GraduationCap} items={STUDENT_STATS} />
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
