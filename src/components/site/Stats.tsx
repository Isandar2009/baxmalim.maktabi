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
        <div className="text-center max-w-3xl mx-auto">
          <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Tasdiqlangan ko'rsatkichlar
          </span>
          <AnimatedHeading
            text="Maktabimizning asosiy statistikasi"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Baxmal tumani ixtisoslashtirilgan maktabi erishgan rasmiy natijalar va sifat ko'rsatkichlari.
          </p>
        </div>

        {/* Quick Highlights Bar */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Respublika Reytingi</span>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-black text-foreground">24-o'rin</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">186 maktab ichida</p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Oliy Toifa Ulushi</span>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-black text-foreground">72.2%</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">26 nafar pedagog</p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Jami Sertifikatlar</span>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-black text-foreground">231 ta</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Xalqaro va milliy</p>
          </div>
          <div className="rounded-2xl border border-teal-500/20 bg-teal-500/5 p-4 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">Xorijiy OTM</span>
            <p className="mt-1 font-display text-2xl sm:text-3xl font-black text-foreground">1 nafar</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Xalqaro grant sohibi</p>
          </div>
        </div>

        {/* Dashboard 2 Cards: Teachers & Students */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Teachers Card */}
          <TiltCard className="stat-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border/60 pb-5">
              <div className="flex items-center gap-4">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/25">
                  <Users className="size-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Ustozlar salohiyati</h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Malaka toifalari va tasdiqlangan sertifikatlar
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                36 Pedagog
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {/* Oliy toifa progress item */}
              <div className="rounded-2xl border border-border/80 bg-background/60 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold flex items-center gap-2">
                    <Star className="size-4 text-emerald-500" /> Oliy toifali pedagoglar
                  </span>
                  <span className="font-display font-extrabold text-lg text-emerald-600">
                    <CountUp value="26" /> nafar <span className="text-xs text-muted-foreground font-normal">(72%)</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" style={{ width: "72.2%" }} />
                </div>
              </div>

              {/* Sub-grid of teacher stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-border/80 bg-background/60 p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-semibold">
                    <Globe className="size-4 text-teal-500" /> Xalqaro sertifikatli
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-foreground">
                    <CountUp value="13" /> <span className="text-sm font-semibold text-muted-foreground">ta</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">C1 / IELTS darajasida</p>
                </div>

                <div className="rounded-2xl border border-border/80 bg-background/60 p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-semibold">
                    <Award className="size-4 text-amber-500" /> Milliy sertifikatli
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-foreground">
                    <CountUp value="14" /> <span className="text-sm font-semibold text-muted-foreground">ta</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">Davlat attestatsiyasi</p>
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Students Card */}
          <TiltCard className="stat-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border/60 pb-5">
              <div className="flex items-center gap-4">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25">
                  <GraduationCap className="size-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">O'quvchilar yutuqlari</h3>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    Imtihonlar, sertifikatlar va qabul natijalari
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                330 O'quvchi
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {/* Milliy sertifikat progress */}
              <div className="rounded-2xl border border-border/80 bg-background/60 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold flex items-center gap-2">
                    <Award className="size-4 text-cyan-500" /> Milliy sertifikatli o'quvchilar
                  </span>
                  <span className="font-display font-extrabold text-lg text-cyan-600">
                    <CountUp value="167" /> nafar <span className="text-xs text-muted-foreground font-normal">(51%)</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" style={{ width: "50.6%" }} />
                </div>
              </div>

              {/* Sub-grid of student stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-border/80 bg-background/60 p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-semibold">
                    <Globe className="size-4 text-blue-500" /> Xalqaro sertifikatli
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-foreground">
                    <CountUp value="37" /> <span className="text-sm font-semibold text-muted-foreground">nafar</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">IELTS / SAT / CEFR</p>
                </div>

                <div className="rounded-2xl border border-border/80 bg-background/60 p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs font-semibold">
                    <TrendingUp className="size-4 text-emerald-500" /> Xorijiy OTMga qabul
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-foreground">
                    <CountUp value="1" /> <span className="text-sm font-semibold text-muted-foreground">nafar</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">Nufuzli xalqaro universitet</p>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
