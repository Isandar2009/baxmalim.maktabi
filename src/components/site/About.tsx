import { Target, Trophy, Sparkles, Award } from "lucide-react";
import { AnimatedHeading } from "./motion";
import { TIMELINE } from "./data";

export function About() {
  return (
    <section id="biz-haqimizda" className="section-pad relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Mission & Values */}
          <div className="lg:col-span-6">
            <span className="glow-badge text-[11px] font-bold text-emerald-600 sm:text-xs dark:text-emerald-400">
              Biz haqimizda
            </span>
            <AnimatedHeading
              text="2022-yildan buyon yuksalish va zafarlar yo'li"
              className="mt-3 text-[clamp(1.5rem,6.5vw,2.1rem)] leading-tight font-extrabold sm:text-4xl lg:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
              Baxmal tumani ixtisoslashtirilgan maktabi qisqa davr ichida butun O'zbekiston bo'ylab 186 ta yetakchi ixtisoslashtirilgan maktablar orasida <strong className="text-foreground">24-o'ringa</strong> ko'tarildi. Bizning maqsadimiz — har bir iqtidorli bolani dunyo miqyosidagi mutaxassis qilib kamolga yetkazish.
            </p>

            {/* Mission Card */}
            <div className="mt-6 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-background to-background p-5 shadow-lg shadow-emerald-500/5 sm:mt-8 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md">
                  <Target className="size-5" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Maktab missiyasi</h3>
                  <p className="text-xs text-muted-foreground">Bizning oliy maqsadimiz</p>
                </div>
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-foreground/80">
                "Iqtidorli yoshlarni haqqoniy saralab olish, zamonaviy ilmiy laboratoriyalar va yuqori malakali o'qituvchilar jamoasi orqali har bir o'quvchining ilmiy salohiyatini to'liq yuzaga chiqarish."
              </p>
            </div>

            {/* 2 Core Pillars */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
              <div className="rounded-2xl border border-border/80 bg-card p-3.5 sm:p-4">
                <Trophy className="size-5 text-amber-500" />
                <p className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">TOP-24</p>
                <p className="text-[11px] leading-tight text-muted-foreground sm:text-xs">186 maktab ichida reyting</p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-card p-3.5 sm:p-4">
                <Sparkles className="size-5 text-emerald-500" />
                <p className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">4 Asosiy Fan</p>
                <p className="text-[11px] leading-tight text-muted-foreground sm:text-xs">Matematika, Fizika, Kimyo, Biologiya</p>
              </div>
            </div>
          </div>

          {/* Right Column: Timeline Journey */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="rounded-3xl border border-border/80 bg-card/70 p-4 shadow-xl backdrop-blur-xl sm:p-8">
              <h3 className="flex items-start gap-2 text-base font-bold leading-snug text-foreground sm:items-center sm:text-lg">
                <Award className="mt-0.5 size-5 shrink-0 text-emerald-500 sm:mt-0" />
                <span>Maktabimizning bosqichma-bosqich rivojlanishi</span>
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">2022-yildan bugungi kungacha bosib o'tilgan yutuqli yo'l</p>

              <div className="relative mt-6 ml-2 space-y-4 border-l-2 border-emerald-500/30 pl-5 sm:mt-8 sm:space-y-6 sm:pl-8">
                {TIMELINE.map((t, idx) => (
                  <div key={t.year} className="group relative">
                    {/* Glowing Bullet centered on 2px border */}
                    <span className="absolute -left-[29px] top-1.5 size-4 rounded-full border-2 border-background bg-emerald-500 shadow-md shadow-emerald-500/50 transition-transform sm:-left-[41px] sm:top-1 sm:group-hover:scale-125" />
                    
                    <div className="rounded-2xl border border-border/60 bg-background/80 p-3.5 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-md sm:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-black text-emerald-600 dark:text-emerald-400">
                          {t.year}-yil
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {idx === 0 ? "Boshlanish" : idx === TIMELINE.length - 1 ? "Bugungi natija" : `Bosqich 0${idx + 1}`}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-foreground/80">
                        {t.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
