import { ClipboardList, FileCheck2, PartyPopper, ArrowRight, FileText, CheckCircle2, Sparkles, HelpCircle } from "lucide-react";
import { AnimatedHeading, TiltCard } from "./motion";

const STEPS = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Ariza topshirish",
    text: "Qabul portali orqali onlayn yoki maktab qabul komissiyasiga shaxsan hujjat topshiriladi.",
    badge: "1-bosqich",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "Kirish sinovlari",
    text: "Tanlangan yo'nalish bo'yicha matematika, fizika yoki kimyo, biologiya fanlaridan test topshiriladi.",
    badge: "2-bosqich",
  },
  {
    step: "03",
    icon: PartyPopper,
    title: "Qabul natijalari",
    text: "Yakuniy natijalar shaffof e'lon qilinadi va o'quvchi ixtisoslashgan sinfga rasman qabul qilinadi.",
    badge: "Natija",
  },
];

const DOCUMENTS = [
  "Tug'ilganlik haqida guvohnoma nusxasi",
  "Maktabdan belgilangan namunadagi ma'lumotnoma",
  "3x4 hajmdagi 4 dona rangli fotosurat",
  "O'quvchining baholar tabeli nusxasi",
];

export function Admission() {
  return (
    <section id="qabul" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="surface-navy relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border border-white/15">
          {/* Ambient background blur */}
          <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 size-80 rounded-full bg-cyan-500/20 blur-3xl" />

          {/* Header */}
          <div className="relative max-w-3xl">
            <span className="glow-badge text-xs font-bold text-emerald-300">
              2026 / 2027 O'quv yili
            </span>
            <AnimatedHeading
              text="Qabul shartlari va saralash bosqichlari"
              className="mt-3 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl"
            />
            <p className="mt-4 text-base text-slate-300 leading-relaxed sm:text-lg">
              Maktabimizga o'quvchilar chuqurlashtirilgan Aniq va Tabiiy fanlar yo'nalishlariga qat'iy shaffoflik va adolatli sinovlar asosida qabul qilinadi.
            </p>
          </div>

          {/* 3 Steps Roadmap */}
          <div className="relative mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, idx) => (
              <TiltCard key={s.title} className="h-full">
                <div className="h-full relative flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/50 hover:bg-white/15">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-black text-emerald-400">
                        {s.step}
                      </span>
                      <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-slate-200">
                        {s.badge}
                      </span>
                    </div>

                    <div className="mt-4 flex size-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                      <s.icon className="size-6" />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white">
                      {s.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      {s.text}
                    </p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Documents & Application CTA Card */}
          <div className="relative mt-10 rounded-2xl border border-white/15 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl">
            <div className="grid gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="size-5 text-emerald-400" />
                  Talab etiladigan asosiy hujjatlar ro'yxati:
                </h4>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DOCUMENTS.map((doc) => (
                    <div key={doc} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <a
                  href="#aloqa"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/50"
                >
                  <Sparkles className="size-4" />
                  Qabulga ariza yuborish
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href="#faq"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition"
                >
                  <HelpCircle className="size-3.5" />
                  Qabul bo'yicha tez-tez beriladigan savollar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
