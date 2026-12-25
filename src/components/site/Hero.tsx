import { MapPin, ArrowRight, Trophy, Sparkles, Award, GraduationCap, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-school.jpg";
import { SCHOOL } from "./data";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="bosh-sahifa" className="surface-navy relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background decorations & glow */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-15" />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[32rem] rounded-full bg-emerald-500/20 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 -right-40 size-[30rem] rounded-full bg-cyan-500/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Information & Actions */}
          <div className="lg:col-span-7">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-emerald-300 backdrop-blur-md">
                <Trophy className="size-3.5 text-emerald-400" />
                Respublikada 24-o'rin (186 maktab ichida)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
                <MapPin className="size-3.5 text-white/70" />
                Baxmal tumani, Jizzax
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
              Baxmal tumani{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                ixtisoslashtirilgan maktabi
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base text-slate-200/90 sm:text-lg leading-relaxed">
              2022-yilda tashkil etilgan zamonaviy davlat ta'lim maskani. Aniq va tabiiy fanlar, ilg'or kimyo-biologiya laboratoriyalari, robototexnika va xalqaro toifali ustozlar jamoasi bilan iqtidorli yoshlar kelajagini quramiz.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#qabul"
                className="group relative inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-emerald-500/50"
              >
                <Sparkles className="size-4" />
                <span>Qabul portaliga o'tish</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#biz-haqimizda"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-white/40"
              >
                Maktab haqida tanishuv
              </a>
            </div>

            {/* Mini Stat Highlights Ribbon */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 pt-6 border-t border-white/15">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-xl sm:text-2xl font-black text-emerald-400">2022</p>
                <p className="text-[11px] font-medium text-slate-300">Tashkil topgan yil</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-xl sm:text-2xl font-black text-cyan-300">24-o'rin</p>
                <p className="text-[11px] font-medium text-slate-300">Respublika reytingi</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-xl sm:text-2xl font-black text-emerald-400">330</p>
                <p className="text-[11px] font-medium text-slate-300">Iqtidorli o'quvchi</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="text-xl sm:text-2xl font-black text-amber-300">36</p>
                <p className="text-[11px] font-medium text-slate-300">Pedagog xodimlar</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-emerald-500/40 via-teal-500/20 to-cyan-500/40 blur-xl opacity-70" />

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
                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <ShieldCheck className="size-3.5 text-emerald-400" />
                    Davlat ixtisoslashtirilgan maktabi
                  </div>
                </div>

                {/* Floating Content / Highlights within card */}
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-white">Baxmal Future Hub</h2>
                      <p className="text-xs text-slate-300">Zamonaviy ixtisoslashgan ta'lim muhiti</p>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 text-xs font-bold text-emerald-300">
                      ★ 4.9 Natija
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                        <Award className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">26 Oliy toifali</p>
                        <p className="text-[10px] text-slate-400 truncate">Tajribali ustozlar</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                        <GraduationCap className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">37 Xalqaro sertifikat</p>
                        <p className="text-[10px] text-slate-400 truncate">O'quvchilar hisobida</p>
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
