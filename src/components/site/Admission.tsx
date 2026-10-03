import { ClipboardList, FileCheck2, MessagesSquare, PartyPopper } from "lucide-react";
import { AnimatedHeading, Stagger, StaggerItem, TiltCard } from "./motion";

const STEPS = [
  {
    icon: ClipboardList,
    title: "1. Ariza topshirish",
    text: "Qabul portali orqali yoki maktab qabulxonasida ariza topshiriladi.",
  },
  {
    icon: FileCheck2,
    title: "2. Kirish sinovlari",
    text: "Tanlangan yo'nalish bo'yicha matematika, fizika yoki kimyo, biologiya fanlaridan test.",
  },
  {
    icon: MessagesSquare,
    title: "3. Suhbat",
    text: "O'quvchi va ota-ona bilan yo'nalish, maqsad va imkoniyatlar bo'yicha suhbat.",
  },
  {
    icon: PartyPopper,
    title: "4. Qabul natijasi",
    text: "Natijalar e'lon qilinadi va o'quvchi ixtisoslashtirilgan sinfga qabul qilinadi.",
  },
];

export function Admission() {
  return (
    <section id="qabul" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="surface-navy overflow-hidden rounded-3xl p-8 sm:p-12">
          <p className="glow-badge text-xs font-semibold tracking-widest text-emerald-soft uppercase">Qabul</p>
          <AnimatedHeading text="Qabul shartlari va bosqichlari" className="mt-3 text-3xl font-bold sm:text-4xl" />
          <p className="mt-4 max-w-2xl text-white/75">
            Aniq fanlar (Matematika, Fizika) va Tabiiy fanlar (Kimyo, Biologiya) yo'nalishlariga
            iqtidorli o'quvchilar tanlov asosida qabul qilinadi.
          </p>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <StaggerItem key={s.title}><TiltCard
                className="h-full rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"
              >
                <s.icon className="size-6 text-emerald-soft" />
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-white/70">{s.text}</p>
              </TiltCard></StaggerItem>
            ))}
          </Stagger>

          <a
            href="#aloqa"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 shadow-[0_0_30px_-6px_var(--accent)] text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Qabul bo'yicha murojaat qoldirish
          </a>
        </div>
      </div>
    </section>
  );
}
