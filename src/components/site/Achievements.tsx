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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="glow-badge text-xs font-bold text-emerald-300">
              O'quvchilarimiz Faxrimiz
            </span>
            <AnimatedHeading
              text="Erishilgan yuksak yutuqlar"
              className="mt-3 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl"
            />
            <p className="mt-4 text-sm sm:text-base text-slate-300">
              Respublika va viloyat olimpiadalari g'oliblari, xalqaro til sertifikati egalari va chet el OTMlariga kirgan bitiruvchilarimiz.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Oldingi"
              className="flex size-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 active:scale-95"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Keyingi"
              className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/25 transition hover:scale-105 active:scale-95"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <Reveal>
          <Carousel setApi={setApi} opts={{ align: "start", loop: true }} className="mt-10">
            <CarouselContent>
              {ACHIEVEMENTS.map((item, index) => (
                <CarouselItem key={`${item.subject}-${index}`} className="sm:basis-1/2 lg:basis-1/3">
                  <TiltCard className="h-full">
                    <article className="h-full flex flex-col justify-between rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-7 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-emerald-400/40 hover:bg-white/15">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className={`flex size-12 items-center justify-center rounded-2xl border ${item.iconColor}`}>
                            <Trophy className="size-6" />
                          </span>
                          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-emerald-300">
                            {item.badge}
                          </span>
                        </div>

                        <div className="mt-6">
                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                            {item.subject} · {item.year}
                          </p>
                          <h3 className="mt-2 text-xl font-bold text-white leading-snug">
                            {item.name}
                          </h3>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/10 flex items-start gap-2.5 text-xs text-slate-200">
                        <Medal className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                        <span className="leading-relaxed">{item.result}</span>
                      </div>
                    </article>
                  </TiltCard>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </Reveal>

        {/* Indicators */}
        <div className="mt-8 flex justify-center gap-2">
          {ACHIEVEMENTS.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Slayd ${index + 1}`}
              onClick={() => api?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                selected === index ? "w-8 bg-emerald-400" : "w-2 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}