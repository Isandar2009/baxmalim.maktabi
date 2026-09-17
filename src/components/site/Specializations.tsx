import { useState } from "react";
import { Atom, FlaskConical, Check } from "lucide-react";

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
    <section id="yonalishlar" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">
          O'quv yo'nalishlari
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ixtisoslashtirilgan yo'nalishlar</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {DIRECTIONS.map((d) => {
            const isActive = active === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onMouseEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
                onClick={() => setActive(d.id)}
                aria-pressed={isActive}
                className={`card-lift rounded-3xl border p-7 text-left sm:p-9 ${
                  isActive
                    ? "border-accent/40 bg-card ring-2 ring-accent/25"
                    : "border-border bg-card"
                }`}
              >
                <span
                  className={`flex size-14 items-center justify-center rounded-2xl ${
                    isActive ? "bg-accent text-accent-foreground" : "bg-secondary text-foreground"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
