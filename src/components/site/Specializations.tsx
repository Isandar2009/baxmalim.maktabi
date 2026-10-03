import { useState } from "react";
import { Atom, FlaskConical, Check } from "lucide-react";
import { AnimatedHeading, Parallax, Stagger, StaggerItem, TiltCard } from "./motion";

const DIRECTIONS = [
  {
    id: "aniq",
    name: "Aniq fanlar",
    subjects: "Matematika, Fizika, Ingliz tili",
    icon: Atom,
    points: [
      "Chuqurlashtirilgan nazariy mashg'ulotlar",
      "Murakkab masalalar yechish seminarlari",
      "Olimpiadalarga maxsus tayyorgarlik",
      "Milliy va xalqaro imtihonlarga yo'naltirilgan darslar",
    ],
  },
  {
    id: "tabiiy",
    name: "Tabiiy fanlar",
    subjects: "Kimyo, Biologiya, Ingliz tili",
    icon: FlaskConical,
    points: [
      "Zamonaviy laboratoriya mashg'ulotlari",
      "Amaliy tajribalar va tadqiqot ishlari",
      "Mikroskopik kuzatishlar va tahlil",
      "Tibbiyot yo'nalishiga tayyorlov modullari",
    ],
  },
];

export function Specializations() {
  const [active, setActive] = useState(DIRECTIONS[0]!.id);

  return (
    <section id="yonalishlar" className="section-pad relative">
      <Parallax speed={70} className="pointer-events-none absolute top-10 left-4 opacity-10"><Atom className="size-32 text-accent" /></Parallax>
      <Parallax speed={-60} className="pointer-events-none absolute right-6 bottom-10 opacity-10"><FlaskConical className="size-28 text-accent" /></Parallax>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="glow-badge text-xs font-semibold tracking-widest text-accent uppercase">
          O'quv yo'nalishlari
        </p>
        <AnimatedHeading text="Ixtisoslashtirilgan yo'nalishlar" className="mt-3 text-3xl font-bold sm:text-4xl" />

        <Stagger className="mt-10 grid gap-6 lg:grid-cols-2" delay={0.2}>
          {DIRECTIONS.map((d) => {
            const isActive = active === d.id;
            return (
              <StaggerItem key={d.id} from={d.id === "aniq" ? "left" : "right"}>
              <TiltCard className="h-full">
              <button
                type="button"
                onMouseEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
                onClick={() => setActive(d.id)}
                aria-pressed={isActive}
                className={`h-full w-full rounded-3xl transition-shadow hover:shadow-xl border p-7 text-left sm:p-9 ${
                  isActive
                    ? "border-accent/40 bg-card ring-2 ring-accent/25"
                    : "border-border bg-card"
                }`}
              >
                <span
                  className={`flex size-14 items-center justify-center rounded-full ${
                    isActive ? "bg-accent text-accent-foreground shadow-[0_0_30px_-4px_var(--accent)]" : "bg-accent/10 text-accent ring-1 ring-accent/30"
                  }`}
                >
                  <d.icon className="size-7" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{d.name}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{d.subjects}</p>
                <ul className="mt-6 space-y-3">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </button>
              </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
