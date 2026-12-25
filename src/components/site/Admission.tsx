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
        <div className="surface-navy relative overflow-hidden rounded-3xl border border-white/15 p-5 shadow-2xl sm:p-10 lg:p-16">
          {/* Ambient background blur */}
          <div className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-emerald-500/20 blur-3xl sm:size-80" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 size-56 rounded-full bg-cyan-500/20 blur-3xl sm:size-80" />

          {/* Header */}
          <div className="relative max-w-3xl">
            <span className="glow-badge text-[11px] font-bold text-emerald-300 sm:text-xs">
              2026 / 2027 O'quv yili
            </span>
            <AnimatedHeading
              text="Qabul shartlari va saralash bosqichlari"
              className="mt-3 text-[clamp(1.5rem,6.5vw,2.1rem)] leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl"
              textClassName="bg-gradient-to-r from-white via-cyan-200 to-emerald-300 bg-clip-text text-transparent"
            />
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-lg">
              Maktabimizga o'quvchilar chuqurlashtirilgan Aniq va Tabiiy fanlar yo'nalishlariga qat'iy shaffoflik va adolatli sinovlar asosida qabul qilinadi.
            </p>
          </div>

          {/* 3 Steps Roadmap */}
          <div className="relative mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <TiltCard key={s.title} className="h-full">
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/50 hover:bg-white/15 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-black text-emerald-400">
                        {s.step}
                      </span>
                      <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-slate-200">
                        {s.badge}
                      </span>
                    </div>

                    <div className="mt-4 flex size-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 sm:size-12">
                      <s.icon className="size-5 sm:size-6" />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-white sm:text-lg">
                      {s.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {s.text}
                    </p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Documents & Application CTA Card */}
          <div className="relative mt-6 rounded-2xl border border-white/15 bg-slate-950/60 p-4 backdrop-blur-xl sm:mt-10 sm:p-8">
            <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h4 className="flex items-center gap-2 text-sm font-bold text-white sm:text-base">
                  <FileText className="size-5 shrink-0 text-emerald-400" />
                  <span>Talab etiladigan asosiy hujjatlar ro'yxati:</span>
                </h4>
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-2">
                  {DOCUMENTS.map((doc) => (
                    <div key={doc} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:items-center">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400 sm:mt-0" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                <a
                  href="#aloqa"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition-all duration-300 active:scale-[0.98] sm:w-auto sm:hover:scale-105 sm:hover:shadow-emerald-500/50"
                >
                  <Sparkles className="size-4 shrink-0" />
                  <span>Qabulga ariza yuborish</span>
                  <ArrowRight className="size-4 shrink-0" />
                </a>
                <a
                  href="#faq"
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 text-center text-xs font-semibold text-slate-300 transition hover:text-white sm:w-auto"
                >
                  <HelpCircle className="size-3.5 shrink-0" />
                  <span>Qabul bo'yicha tez-tez beriladigan savollar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
