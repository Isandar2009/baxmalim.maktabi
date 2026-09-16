import { GraduationCap, Users } from "lucide-react";
import { STUDENT_STATS, TEACHER_STATS } from "./data";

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
    <div className="card-lift rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="surface-navy flex size-12 items-center justify-center rounded-2xl">
          <Icon className="size-6" />
        </span>
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={
              i === 0
                ? "rounded-2xl bg-accent/10 p-4 ring-1 ring-accent/25"
                : "rounded-2xl bg-secondary p-4"
            }
          >
            <p className="font-display text-3xl font-bold sm:text-4xl">{item.value}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section id="statistika" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Statistika</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Maktab ko'rsatkichlari</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Pedagoglar va o'quvchilarimizning tasdiqlangan natijalari — sertifikatlar, toifalar va
          bitiruvchilar bo'yicha aniq raqamlar.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <StatCard
            title="Pedagoglar"
            subtitle="Malaka va sertifikatlar bo'yicha"
            icon={Users}
            items={TEACHER_STATS}
          />
          <StatCard
            title="O'quvchilar"
            subtitle="Natijalar va sertifikatlar bo'yicha"
            icon={GraduationCap}
            items={STUDENT_STATS}
          />
        </div>
      </div>
    </section>
  );
}
