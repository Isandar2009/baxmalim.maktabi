import { useState } from "react";
import { Atom, FlaskConical, Check, ArrowRight } from "lucide-react";
import { AnimatedHeading, Parallax, Stagger, StaggerItem, TiltCard } from "./motion";

const DIRECTIONS = [
  {
    id: "aniq",
    name: "Aniq fanlar yo'nalishi",
    badge: "STEM & Muhandislik",
    subjects: ["Matematika", "Fizika", "Ingliz tili", "Informatika"],
    icon: Atom,
    color: "from-blue-600 to-indigo-600",
    glowColor: "rgba(59, 130, 246, 0.25)",
    points: [
      "Chuqurlashtirilgan nazariy va amaliy mashg'ulotlar",
      "Olimpiada va murakkab masalalar yechish mahorat darslari",
      "Xalqaro sertifikatlar (SAT, IELTS) va grantlarga yo'naltirilgan darslar",
      "IT, robototexnika va algoritmik fikrlash integratsiyasi",
    ],
    targetCareer: "Muhandislik, Dasturlash, Moliya, Arxitektura, Ilmiy tadqiqotlar",
  },
  {
    id: "tabiiy",
    name: "Tabiiy fanlar yo'nalishi",
    badge: "Tibbiyot & Biotexnologiya",
    subjects: ["Kimyo", "Biologiya", "Ingliz tili", "Ekologiya"],
    icon: FlaskConical,
    color: "from-emerald-600 to-teal-600",
    glowColor: "rgba(16, 185, 129, 0.25)",
    points: [
      "Zamonaviy jihozlangan laboratoriyalarda muntazam amaliy tajribalar",
      "Mikroskopik kuzatishlar, moddalar tahlili va tadqiqot ishlari",
      "Respublika va xalqaro biologiya/kimyo olimpiadalariga maxsus tayyorlov",
      "Tibbiyot va farmatsevtika OTMlariga kirish sinovlariga yo'naltirilgan dastur",
    ],
    targetCareer: "Tibbiyot, Farmatsevtika, Biotexnologiya, Kimyo sanoati, Genetika",
  },
];

export function Specializations() {
  const [active, setActive] = useState(DIRECTIONS[0]!.id);

  return (
    <section id="yonalishlar" className="section-pad relative overflow-hidden">
      <Parallax speed={60} className="pointer-events-none absolute top-10 left-4 opacity-10">
        <Atom className="size-36 text-blue-500" />
      </Parallax>
      <Parallax speed={-50} className="pointer-events-none absolute right-6 bottom-10 opacity-10">
        <FlaskConical className="size-32 text-emerald-500" />
      </Parallax>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Ta'lim dasturlari
          </span>
          <AnimatedHeading
            text="Ixtisoslashtirilgan o'quv yo'nalishlari"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            O'quvchilarimiz qiziqishlari va kelajak kasblariga mos ravishda 2 ta asosiy yo'nalish bo'yicha chuqur bilim oladilar.
          </p>
        </div>

        <Stagger className="mt-12 grid gap-8 lg:grid-cols-2" delay={0.15}>
          {DIRECTIONS.map((d) => {
            const isActive = active === d.id;
            return (
              <StaggerItem key={d.id} from={d.id === "aniq" ? "left" : "right"}>
                <TiltCard className="h-full">
                  <div
                    onMouseEnter={() => setActive(d.id)}
                    className={`relative h-full flex flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-9 transition-all duration-300 ${
                      isActive
                        ? "border-emerald-500/40 bg-card shadow-2xl shadow-emerald-500/10 ring-2 ring-emerald-500/20"
                        : "border-border/80 bg-card/80 hover:border-emerald-500/30"
                    }`}
                  >
                    {/* Top gradient glow inside card */}
                    <div
                      className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full blur-3xl opacity-30 transition-opacity"
                      style={{ background: d.glowColor }}
                    />

                    <div>
                      {/* Top icon & Badge */}
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-tr ${d.color} text-white shadow-lg`}
                        >
                          <d.icon className="size-7" />
                        </div>
                        <span className="rounded-full border border-border bg-secondary px-3.5 py-1 text-xs font-semibold text-foreground">
                          {d.badge}
                        </span>
                      </div>

                      {/* Title & Subjects */}
                      <h3 className="mt-6 text-2xl font-bold sm:text-3xl text-foreground">
                        {d.name}
                      </h3>

                      {/* Subject Chips */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {d.subjects.map((sub) => (
                          <span
                            key={sub}
                            className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>

                      {/* Key Points */}
                      <div className="mt-6 space-y-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Dastur afzalliklari:
                        </p>
                        <ul className="space-y-2.5">
                          {d.points.map((p) => (
                            <li key={p} className="flex items-start gap-3 text-sm text-foreground/80">
                              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600">
                                <Check className="size-3" />
                              </span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom Career Target & Action */}
                    <div className="mt-8 pt-5 border-t border-border/80">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">Yo'naltirilgan kasblar:</span> {d.targetCareer}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <a
                          href="#qabul"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 group"
                        >
                          Qabul shartlarini ko'rish
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <span className="text-xs text-muted-foreground font-medium">
                          6–10-sinflar uchun
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
