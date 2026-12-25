import { MapPin, ArrowRight, Trophy, Sparkles, Award, GraduationCap, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-school.jpg";
import { SCHOOL } from "./data";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="bosh-sahifa" className="surface-navy relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24">
      {/* Background decorations & glow */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-15" />
      <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-emerald-500/20 blur-[90px] sm:-top-40 sm:-left-40 sm:size-[32rem] sm:blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 -right-24 size-60 rounded-full bg-cyan-500/15 blur-[90px] sm:-right-40 sm:size-[30rem] sm:blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Information & Actions */}
          <div className="lg:col-span-7">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-300 backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-xs">
                <Trophy className="size-3.5 shrink-0 text-emerald-400" />
                Respublikada 24-o'rin (186 maktab ichida)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-xs">
                <MapPin className="size-3.5 shrink-0 text-white/70" />
                Baxmal tumani, Jizzax
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 text-[clamp(1.6rem,7.1vw,2.25rem)] leading-[1.15] font-extrabold tracking-tight text-white sm:mt-5 sm:text-5xl sm:leading-[1.12] lg:text-6xl">
              Baxmal tumani{" "}
              <span className="block bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                ixtisoslashtirilgan maktabi
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:mt-5 sm:text-lg">
              2022-yilda tashkil etilgan zamonaviy davlat ta'lim maskani. Aniq va tabiiy fanlar, ilg'or kimyo-biologiya laboratoriyalari, robototexnika va xalqaro toifali ustozlar jamoasi bilan iqtidorli yoshlar kelajagini quramiz.
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#qabul"
                className="group relative inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition-all duration-300 active:scale-[0.98] sm:w-auto sm:hover:scale-[1.02] sm:hover:shadow-emerald-500/50"
              >
                <Sparkles className="size-4 shrink-0" />
                <span>Qabul portaliga o'tish</span>
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#biz-haqimizda"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 active:bg-white/20 sm:w-auto sm:hover:border-white/40 sm:hover:bg-white/20"
              >
                Maktab haqida tanishuv
              </a>
            </div>

            {/* Mini Stat Highlights Ribbon */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 border-t border-white/15 pt-5 sm:mt-10 sm:grid-cols-4 sm:gap-3 sm:pt-6">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-lg font-black text-emerald-400 sm:text-2xl">2022</p>
                <p className="text-[11px] font-medium leading-tight text-slate-300">Tashkil topgan yil</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-lg font-black text-cyan-300 sm:text-2xl">24-o'rin</p>
                <p className="text-[11px] font-medium leading-tight text-slate-300">Respublika reytingi</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-lg font-black text-emerald-400 sm:text-2xl">330</p>
                <p className="text-[11px] font-medium leading-tight text-slate-300">Iqtidorli o'quvchi</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-lg font-black text-amber-300 sm:text-2xl">36</p>
                <p className="text-[11px] font-medium leading-tight text-slate-300">Pedagog xodimlar</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-emerald-500/40 via-teal-500/20 to-cyan-500/40 opacity-70 blur-xl" />

              {/* Main Card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-900/80 shadow-2xl backdrop-blur-xl">
                {/* School Photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={heroImg}
                    alt="Baxmal tumani ixtisoslashtirilgan maktabi binosi va o'quvchilari"
                    className="size-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  {/* Top Badge inside photo */}
                  <div className="absolute top-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:gap-2 sm:text-xs">
                    <ShieldCheck className="size-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate">Davlat ixtisoslashtirilgan maktabi</span>
                  </div>
                </div>

                {/* Floating Content / Highlights within card */}
                <div className="space-y-3 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-white">Baxmal Future Hub</h2>
                      <p className="text-xs text-slate-300">Zamonaviy ixtisoslashgan ta'lim muhiti</p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
                      ★ 4.9 Natija
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-2 min-[380px]:grid-cols-2">
                    <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                        <Award className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-tight text-white">26 Oliy toifali</p>
                        <p className="text-[10px] leading-tight text-slate-400">Tajribali ustozlar</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                        <GraduationCap className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-tight text-white">37 Xalqaro sertifikat</p>
                        <p className="text-[10px] leading-tight text-slate-400">O'quvchilar hisobida</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
