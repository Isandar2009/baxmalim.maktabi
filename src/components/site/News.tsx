import { CalendarDays, ArrowUpRight } from "lucide-react";
import { NEWS } from "./data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import heroImg from "@/assets/hero-school.jpg";
import labImg from "@/assets/lab.jpg";
import libraryImg from "@/assets/library-1.jpg";
import roboticsImg from "@/assets/robotics.jpg";
import { AnimatedHeading } from "./motion";

const NEWS_IMAGES = {
  school: heroImg,
  lab: labImg,
  library: libraryImg,
  robotics: roboticsImg,
};

export function News() {
  return (
    <section id="yangiliklar" className="section-pad relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Maktab hayoti
          </span>
          <AnimatedHeading
            text="Yangiliklar va so'nggi tadbirlar"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Maktabimizda o'tkazilayotgan olimpiadalar, yangi jihozlar va qabul e'lonlaridan xabardor bo'ling.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {NEWS.map((n) => {
            const imgUrl = NEWS_IMAGES[n.image as keyof typeof NEWS_IMAGES] || heroImg;
            return (
              <article
                key={n.title}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card shadow-lg transition-all duration-300 hover:border-emerald-500/40 hover:shadow-2xl"
              >
                <div>
                  {/* Thumbnail Image Header */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                    <img
                      src={imgUrl}
                      alt={n.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <span className="absolute top-3 left-3 rounded-full bg-emerald-600/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-white shadow-md">
                      {n.tag}
                    </span>

                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                      <CalendarDays className="size-3.5 text-emerald-400" />
                      {n.date}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      {n.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {n.text}
                    </p>
                  </div>
                </div>

                {/* Footer Action with Dialog */}
                <div className="px-6 pb-6 pt-0">
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-xs font-bold text-foreground transition-all duration-200 hover:bg-emerald-600 hover:text-white"
                      >
                        Batafsil o'qish
                        <ArrowUpRight className="size-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto p-0 sm:rounded-3xl border-border">
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={imgUrl}
                          alt={n.title}
                          className="size-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                        <span className="absolute bottom-4 left-6 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                          {n.tag}
                        </span>
                      </div>
                      <div className="px-6 pb-8 pt-4 sm:px-8">
                        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-3">
                          <CalendarDays className="size-4 text-emerald-500" />
                          <span>{n.date}</span>
                        </div>
                        <DialogHeader>
                          <DialogTitle className="text-xl font-extrabold text-foreground sm:text-2xl leading-snug">
                            {n.title}
                          </DialogTitle>
                          <DialogDescription className="mt-4 text-sm leading-7 text-muted-foreground text-left whitespace-pre-line">
                            {n.fullText}
                          </DialogDescription>
                        </DialogHeader>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
