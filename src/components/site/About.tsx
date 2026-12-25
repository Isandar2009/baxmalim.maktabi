import { Target, Trophy, Sparkles, Award } from "lucide-react";
import { AnimatedHeading } from "./motion";
import { TIMELINE } from "./data";

export function About() {
  return (
    <section id="biz-haqimizda" className="section-pad relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Mission & Values */}
          <div className="lg:col-span-6">
            <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Biz haqimizda
            </span>
            <AnimatedHeading
              text="2022-yildan buyon yuksalish va zafarlar yo'li"
              className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            />
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              Baxmal tumani ixtisoslashtirilgan maktabi qisqa davr ichida butun O'zbekiston bo'ylab 186 ta yetakchi ixtisoslashtirilgan maktablar orasida <strong className="text-foreground">24-o'ringa</strong> ko'tarildi. Bizning maqsadimiz — har bir iqtidorli bolani dunyo miqyosidagi mutaxassis qilib kamolga yetkazish.
            </p>

            {/* Mission Card */}
            <div className="mt-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-background to-background p-6 sm:p-7 shadow-lg shadow-emerald-500/5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md">
                  <Target className="size-5" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Maktab missiyasi</h3>
                  <p className="text-xs text-muted-foreground">Bizning oliy maqsadimiz</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-foreground/80 leading-relaxed italic">
                "Iqtidorli yoshlarni haqqoniy saralab olish, zamonaviy ilmiy laboratoriyalar va yuqori malakali o'qituvchilar jamoasi orqali har bir o'quvchining ilmiy salohiyatini to'liq yuzaga chiqarish."
              </p>
            </div>

            {/* 3 Core Pillars */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <Trophy className="size-5 text-amber-500" />
                <p className="mt-2 font-display text-2xl font-bold text-foreground">TOP-24</p>
                <p className="text-xs text-muted-foreground">186 maktab ichida reyting</p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <Sparkles className="size-5 text-emerald-500" />
                <p className="mt-2 font-display text-2xl font-bold text-foreground">4 Asosiy Fan</p>
                <p className="text-xs text-muted-foreground">Matematika, Fizika, Kimyo, Biologiya</p>
              </div>
            </div>
          </div>

          {/* Right Column: Timeline Journey */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="rounded-3xl border border-border/80 bg-card/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Award className="size-5 text-emerald-500" /> Maktabimizning bosqichma-bosqich rivojlanishi
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">2022-yildan bugungi kungacha bosib o'tilgan yutuqli yo'l</p>

              <div className="mt-8 relative space-y-6 border-l-2 border-emerald-500/30 pl-6 sm:pl-8 ml-2">
                {TIMELINE.map((t, idx) => (
                  <div key={t.year} className="relative group">
                    {/* Glowing Bullet */}
                    <span className="absolute -left-[31px] sm:-left-[39px] top-1 size-4 rounded-full border-2 border-background bg-emerald-500 shadow-md shadow-emerald-500/50 transition-transform group-hover:scale-125" />
                    
                    <div className="rounded-2xl border border-border/60 bg-background/80 p-4 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-black text-emerald-600 dark:text-emerald-400">
                          {t.year}-yil
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                          {idx === 0 ? "Boshlanish" : idx === TIMELINE.length - 1 ? "Bugungi natija" : `Bosqich 0${idx + 1}`}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-foreground/80 leading-relaxed font-medium">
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
