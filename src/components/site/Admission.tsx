import { ClipboardList, FileCheck2, MessagesSquare, PartyPopper } from "lucide-react";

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
          <p className="text-sm font-semibold tracking-widest text-emerald-soft uppercase">Qabul</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Qabul shartlari va bosqichlari</h2>
          <p className="mt-4 max-w-2xl text-white/75">
            Aniq fanlar (Matematika, Fizika) va Tabiiy fanlar (Kimyo, Biologiya) yo'nalishlariga
            iqtidorli o'quvchilar tanlov asosida qabul qilinadi.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"
              >
                <s.icon className="size-6 text-emerald-soft" />
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-white/70">{s.text}</p>
              </div>
            ))}
          </div>

          <a
            href="#aloqa"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Qabul bo'yicha murojaat qoldirish
          </a>
        </div>
      </div>
    </section>
  );
}
