import { Target, Trophy, Sparkles } from "lucide-react";
import { AnimatedHeading, Stagger, StaggerItem, TiltCard } from "./motion";
import { TIMELINE } from "./data";

export function About() {
  return (
    <section id="biz-haqimizda" className="section-pad bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="glow-badge text-xs font-semibold tracking-widest text-accent uppercase">
            Biz haqimizda
          </p>
          <AnimatedHeading text="2022-yildan buyon rivojlanish yo'li" className="mt-3 text-3xl font-bold sm:text-4xl" />
          <p className="mt-5 text-muted-foreground">
            Maktabimiz 2022-yilda tashkil etilgan bo'lib, qisqa vaqt ichida respublikaning asosiy
            186 ta ixtisoslashtirilgan maktablari ichida 24-o'rinni egalladi.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <Target className="size-5 text-accent" />
              <h3 className="mt-3 font-semibold">Maktab missiyasi</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Iqtidorli yoshlarni saralab olish, zamonaviy laboratoriyalar va yuqori malakali
                o'qituvchilar jamoasi orqali har bir o'quvchining salohiyatini yuzaga chiqarish.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5">
                <Trophy className="size-5 text-accent" />
                <p className="mt-3 font-display text-2xl font-bold">24-o'rin</p>
                <p className="text-sm text-muted-foreground">186 maktab ichida respublika reytingi</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <Sparkles className="size-5 text-accent" />
                <p className="mt-3 font-display text-2xl font-bold">4 fan</p>
                <p className="text-sm text-muted-foreground">
                  Matematika, Fizika, Kimyo, Biologiya
                </p>
              </div>
            </div>
          </div>
        </div>

        <Stagger className="relative space-y-6 border-l border-border pl-7">
          {TIMELINE.map((t) => (
            <StaggerItem key={t.year} from="right" className="relative">
              <span className="absolute top-1.5 -left-[2.19rem] size-3 rounded-full bg-accent ring-4 ring-secondary" />
              <p className="font-display text-lg font-bold">{t.year}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
