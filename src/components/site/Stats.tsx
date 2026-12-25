import { GraduationCap, Users, Award, Globe, Star, TrendingUp } from "lucide-react";
import { AnimatedHeading, Parallax, TiltCard } from "./motion";
import { CountUp } from "./CountUp";

export function Stats() {
  return (
    <section id="statistika" className="section-pad relative overflow-hidden bg-slate-50/70 dark:bg-slate-900/30">
      <Parallax speed={80} className="pointer-events-none absolute -top-24 -left-20">
        <div className="glow-sphere-emerald size-[30rem]" />
      </Parallax>
      <Parallax speed={-80} className="pointer-events-none absolute -right-20 -bottom-20">
        <div className="glow-sphere-cyan size-[28rem]" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="glow-badge text-[11px] font-bold text-emerald-600 sm:text-xs dark:text-emerald-400">
            Tasdiqlangan ko'rsatkichlar
          </span>
          <AnimatedHeading
            text="Maktabimizning asosiy statistikasi"
            className="mt-3 text-[clamp(1.5rem,6.5vw,2.1rem)] leading-tight font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-3 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-700 sm:text-sm dark:text-emerald-300">
            2025/2026 o'quv yili yakuniy natijalari
          </p>
          <p className="mt-3 text-sm text-muted-foreground sm:mt-4 sm:text-lg">
            Baxmal tumani ixtisoslashtirilgan maktabi erishgan rasmiy natijalar va sifat ko'rsatkichlari.
          </p>
        </div>

        {/* Quick Highlights Bar */}
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3 lg:gap-4">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-center sm:p-4">
            <span className="block text-[10px] font-semibold uppercase leading-tight tracking-wider text-emerald-600 sm:text-xs dark:text-emerald-400">Respublika Reytingi</span>
            <p className="mt-1 font-display text-xl font-black text-foreground sm:text-3xl">24-o'rin</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">186 maktab ichida</p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-3 text-center sm:p-4">
            <span className="block text-[10px] font-semibold uppercase leading-tight tracking-wider text-cyan-600 sm:text-xs dark:text-cyan-400">Oliy Toifa Ulushi</span>
            <p className="mt-1 font-display text-xl font-black text-foreground sm:text-3xl">72.2%</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">26 nafar pedagog</p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-3 text-center sm:p-4">
            <span className="block text-[10px] font-semibold uppercase leading-tight tracking-wider text-amber-600 sm:text-xs dark:text-amber-400">Jami Sertifikatlar</span>
            <p className="mt-1 font-display text-xl font-black text-foreground sm:text-3xl">231 ta</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Xalqaro va milliy</p>
          </div>
          <div className="rounded-2xl border border-teal-500/20 bg-teal-500/5 p-3 text-center sm:p-4">
            <span className="block text-[10px] font-semibold uppercase leading-tight tracking-wider text-teal-600 sm:text-xs dark:text-teal-400">Xorijiy OTM</span>
            <p className="mt-1 font-display text-xl font-black text-foreground sm:text-3xl">1 nafar</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Xalqaro grant sohibi</p>
          </div>
        </div>

        {/* Dashboard 2 Cards: Teachers & Students */}
        <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-8 lg:grid-cols-2">
          {/* Teachers Card */}
          <TiltCard className="stat-glass rounded-3xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4 sm:pb-5">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/25 sm:size-14">
                  <Users className="size-5 sm:size-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-snug sm:text-xl">Ustozlar salohiyati</h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Malaka toifalari va tasdiqlangan sertifikatlar
                  </p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                36 Pedagog
              </span>
            </div>

            <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
              {/* Oliy toifa progress item */}
              <div className="rounded-2xl border border-border/80 bg-background/60 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm">
                  <span className="flex items-center gap-2 font-semibold">
                    <Star className="size-4 shrink-0 text-emerald-500" /> Oliy toifali pedagoglar
                  </span>
                  <span className="whitespace-nowrap font-display text-base font-extrabold text-emerald-600 sm:text-lg">
                    <CountUp value="26" /> nafar <span className="text-xs font-normal text-muted-foreground">(72%)</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" style={{ width: "72.2%" }} />
                </div>
              </div>

              {/* Sub-grid of teacher stats */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="rounded-2xl border border-border/80 bg-background/60 p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-tight text-muted-foreground sm:gap-2 sm:text-xs">
                    <Globe className="size-3.5 shrink-0 text-teal-500 sm:size-4" /> Xalqaro sertifikatli
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                    <CountUp value="13" /> <span className="text-xs font-semibold text-muted-foreground sm:text-sm">ta</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-muted-foreground">C1 / IELTS darajasida</p>
                </div>

                <div className="rounded-2xl border border-border/80 bg-background/60 p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-tight text-muted-foreground sm:gap-2 sm:text-xs">
                    <Award className="size-3.5 shrink-0 text-amber-500 sm:size-4" /> Milliy sertifikatli
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                    <CountUp value="14" /> <span className="text-xs font-semibold text-muted-foreground sm:text-sm">ta</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-muted-foreground">Davlat attestatsiyasi</p>
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Students Card */}
          <TiltCard className="stat-glass rounded-3xl p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4 sm:pb-5">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25 sm:size-14">
                  <GraduationCap className="size-5 sm:size-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-snug sm:text-xl">O'quvchilar yutuqlari</h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Imtihonlar, sertifikatlar va qabul natijalari
                  </p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                330 O'quvchi
              </span>
            </div>

            <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
              {/* Milliy sertifikat progress */}
              <div className="rounded-2xl border border-border/80 bg-background/60 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm">
                  <span className="flex items-center gap-2 font-semibold">
                    <Award className="size-4 shrink-0 text-cyan-500" /> Milliy sertifikatli o'quvchilar
                  </span>
                  <span className="whitespace-nowrap font-display text-base font-extrabold text-cyan-600 sm:text-lg">
                    <CountUp value="167" /> nafar <span className="text-xs font-normal text-muted-foreground">(51%)</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" style={{ width: "50.6%" }} />
                </div>
              </div>

              {/* Sub-grid of student stats */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="rounded-2xl border border-border/80 bg-background/60 p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-tight text-muted-foreground sm:gap-2 sm:text-xs">
                    <Globe className="size-3.5 shrink-0 text-blue-500 sm:size-4" /> Xalqaro sertifikatli
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                    <CountUp value="37" /> <span className="text-xs font-semibold text-muted-foreground sm:text-sm">nafar</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-muted-foreground">IELTS / SAT / CEFR</p>
                </div>

                <div className="rounded-2xl border border-border/80 bg-background/60 p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold leading-tight text-muted-foreground sm:gap-2 sm:text-xs">
                    <TrendingUp className="size-3.5 shrink-0 text-emerald-500 sm:size-4" /> Xorijiy OTMga qabul
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                    <CountUp value="1" /> <span className="text-xs font-semibold text-muted-foreground sm:text-sm">nafar</span>
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-muted-foreground">Nufuzli xalqaro universitet</p>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
