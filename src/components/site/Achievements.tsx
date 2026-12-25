import { useEffect, useState } from "react";
import { Medal, Trophy, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { AnimatedHeading, Parallax, Reveal, TiltCard } from "./motion";

const ACHIEVEMENTS = [
  {
    name: "Abduraxmonova Surayyo",
    result:
      "Baxmal tumani ixtisoslashtirilgan maktabi direktori Abduraxmonova Surayyo rus tili fanidan oliy toifani qo'lga kiritdi. Yutuqlari bardavom bo'lsin! Maktab jamoasi mustahkam sog'lik, oilaviy farovonlik va kasbiy muvaffaqiyatlar tilaydi.",
    subject: "Rus tili · Oliy toifa",
    year: "2026",
    badge: "Oliy toifa",
    image: "/abduraxmonova-surayyo.png",
    iconColor: "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
  },
  {
    name: "Yil o'qituvchisi",
    result:
      "Baxmal tuman ixtisoslashtirilgan maktabi kimyo fani o'qituvchisi Jonzoqov Turg'un Karimovich tanlov g'olibi bo'ldi.",
    subject: "Jonzoqov Turg'un Karimovich",
    year: "2026",
    badge: "Yil o'qituvchisi",
    image: "/turgun-jonzoqov.png",
    iconColor: "text-amber-400 bg-amber-500/20 border-amber-500/30",
  },
  {
    name: "Xalq ta'limi a'lochisi",
    result:
      "Informatika fani o'qituvchisi Xasanova Mavjuda Xo'jamurodovna uzoq yillik samarali faoliyati va ta'lim rivojiga qo'shgan hissasi uchun ko'krak nishoni bilan taqdirlandi.",
    subject: "Xasanova Mavjuda Xo'jamurodovna",
    year: "2026",
    badge: "Xalq ta'limi a'lochisi",
    image: "/mavjuda-xasanova.png",
    iconColor: "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
  },
  {
    name: "IELTS 8.0 — C1",
    result:
      "Baxmal tumani ixtisoslashtirilgan maktabi 10-sinf o'quvchisi Safarov Quvonch Abdusalom o'g'li birinchi urinishidayoq 8.0 ballga erishdi.",
    subject: "Safarov Quvonch Abdusalom o'g'li",
    year: "2026",
    badge: "IELTS C1",
    image: "/safarov-quvonch.png",
    scoreImage: "/safarov-ielts.png",
    iconColor: "text-cyan-400 bg-cyan-500/20 border-cyan-500/30",
  },
  {
    name: "Usmonqulov Fayruz",
    result:
      "Asosiy fan olimpiadasining III (viloyat) bosqichida kimyo fanidan faxrli 1-o'rinni egalladi. Kimyo fani o'qituvchisi Qobilov Mirsaidga o'quvchining salohiyatini rivojlantirishdagi hissasi uchun minnatdorlik bildiramiz. Respublika bosqichida omad tilaymiz!",
    subject: "Kimyo · Asosiy fan olimpiadasi",
    year: "2026",
    badge: "Viloyat bosqichi · 1-o'rin",
    image: "/usmonqulov-fayruz.png",
    iconColor: "text-amber-400 bg-amber-500/20 border-amber-500/30",
  },
  {
    name: "Safarov Navro'z",
    result:
      "Asosiy fan olimpiadasining III (viloyat) bosqichida matematika fanidan faxrli 2-o'rinni egalladi. Matematika fani o'qituvchisi Toshtemirov Ravshanga o'quvchining salohiyatini rivojlantirishdagi hissasi uchun minnatdorlik bildiramiz. Respublika bosqichida omad tilaymiz!",
    subject: "Matematika · Asosiy fan olimpiadasi",
    year: "2026",
    badge: "Viloyat bosqichi · 2-o'rin",
    image: "/safarov-navroz.png",
    iconColor: "text-slate-300 bg-slate-500/20 border-slate-400/30",
  },
  {
    name: "O'ktamov Behruz",
    result:
      "Asosiy fan olimpiadasining III (viloyat) bosqichida informatika fanidan faxrli 3-o'rinni egalladi. Informatika fani o'qituvchisi Xasanova Mavjudaga o'quvchining salohiyatini rivojlantirishdagi hissasi uchun minnatdorlik bildiramiz. Respublika bosqichida omad tilaymiz!",
    subject: "Informatika · Asosiy fan olimpiadasi",
    year: "2026",
    badge: "Viloyat bosqichi · 3-o'rin",
    image: "/oktamov-behruz.png",
    iconColor: "text-blue-400 bg-blue-500/20 border-blue-500/30",
  },
  {
    name: "Fan Olimpiadasi G'olibi",
    result: "Viloyat fan olimpiadasida 1-o'rin va Respublika yo'llanmasi",
    subject: "Matematika",
    year: "2026",
    badge: "1-o'rin Oltin",
    iconColor: "text-amber-400 bg-amber-500/20 border-amber-500/30",
  },
  {
    name: "Xalqaro Til Sertifikati",
    result: "IELTS 7.5 (C1 daraja) xalqaro imtihonida yuksak natija",
    subject: "Ingliz tili",
    year: "2026",
    badge: "IELTS C1",
    iconColor: "text-cyan-400 bg-cyan-500/20 border-cyan-500/30",
  },
  {
    name: "Xorijiy OTM Talabasi",
    result: "Nufuzli xorijiy universitetga to'liq grant asosida qabul",
    subject: "Xalqaro Ta'lim",
    year: "2026",
    badge: "100% Grant",
    iconColor: "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
  },
  {
    name: "Kimyo-Biologiya Tanlovi",
    result: "Milliy sertifikat A+ daraja va viloyat olimpiadasi sovrindori",
    subject: "Kimyo va Biologiya",
    year: "2026",
    badge: "A+ Daraja",
    iconColor: "text-teal-400 bg-teal-500/20 border-teal-500/30",
  },
  {
    name: "Fizika & Robototexnika",
    result: "Muhandislik va amaliy fizika bo'yicha loyiha g'olibi",
    subject: "Fizika",
    year: "2026",
    badge: "Innovatsiya",
    iconColor: "text-blue-400 bg-blue-500/20 border-blue-500/30",
  },
];

export function Achievements() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section id="yutuqlar" className="section-pad surface-navy relative overflow-hidden">
      <Parallax speed={80} className="pointer-events-none absolute -top-10 -right-10 opacity-15">
        <Trophy className="size-60 text-emerald-400" />
      </Parallax>
      <div className="pointer-events-none absolute bottom-0 left-10 size-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end sm:gap-4">
          <div className="max-w-2xl">
            <span className="glow-badge text-[11px] font-bold text-emerald-300 sm:text-xs">
              O'quvchilarimiz Faxrimiz
            </span>
            <AnimatedHeading
              text="Erishilgan yuksak yutuqlar"
              className="mt-3 text-[clamp(1.5rem,6.5vw,2.1rem)] leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl"
              textClassName="text-gradient-emerald"
            />
            <p className="mt-3 text-sm text-slate-300 sm:mt-4 sm:text-base">
              Respublika va viloyat olimpiadalari g'oliblari, xalqaro til sertifikati egalari va chet el OTMlariga kirgan bitiruvchilarimiz.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Oldingi"
              className="flex size-10 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition active:scale-95 hover:bg-white/20 sm:size-11"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Keyingi"
              className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition active:scale-95 hover:scale-105 sm:size-11"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <Reveal>
          <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="mt-7 sm:mt-10">
            <CarouselContent>
              {ACHIEVEMENTS.map((item, index) => (
                <CarouselItem key={`${item.subject}-${index}`} className="basis-[88%] sm:basis-1/2 lg:basis-1/3">
                  <TiltCard className="h-full">
                    <article className="flex h-full flex-col justify-start rounded-3xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40 hover:bg-white/15 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.subject}
                              className="size-14 rounded-2xl object-cover object-top ring-2 ring-amber-400/30 sm:size-16"
                            />
                          ) : (
                            <span className={`flex size-11 shrink-0 items-center justify-center rounded-2xl border sm:size-12 ${item.iconColor}`}>
                              <Trophy className="size-5 sm:size-6" />
                            </span>
                          )}
                          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-emerald-300 sm:text-xs">
                            {item.badge}
                          </span>
                        </div>

                        <div className="mt-5 sm:mt-6">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 sm:text-xs">
                            {item.subject} · {item.year}
                          </p>
                          <h3 className="mt-2 text-lg font-bold leading-snug text-white sm:text-xl">
                            {item.name}
                          </h3>
                        </div>
                      </div>

                      <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs text-slate-200 sm:mt-6">
                        <Medal className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                        <span className="leading-relaxed">{item.result}</span>
                      </div>
                      {item.scoreImage && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {[
                            ["Speaking", "7.0"],
                            ["Listening", "8.5"],
                            ["Reading", "9.0"],
                            ["Writing", "7.0"],
                          ].map(([label, score]) => (
                            <span
                              key={label}
                              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300"
                            >
                              {label}
                              <strong className="text-xs font-extrabold text-cyan-300">{score}</strong>
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </TiltCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </Reveal>

        {/* Indicators */}
        <div className="mt-6 flex justify-center gap-1 sm:mt-8">
          {ACHIEVEMENTS.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Slayd ${index + 1}`}
              onClick={() => api?.scrollTo(index)}
              className="flex min-h-[32px] items-center justify-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  selected === index ? "w-8 bg-emerald-400" : "w-2 bg-white/25 hover:bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}