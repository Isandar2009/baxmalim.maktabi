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
import libraryImg from "@/assets/library.jpg";
import roboticsImg from "@/assets/robotics.jpg";

const NEWS_IMAGES = {
  school: heroImg,
  lab: labImg,
  library: libraryImg,
  robotics: roboticsImg,
};

export function News() {
  return (
    <section id="yangiliklar" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="glow-badge text-xs font-semibold tracking-widest text-accent uppercase">Yangiliklar</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Yangiliklar va tadbirlar</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {NEWS.map((n) => (
            <article
              key={n.title}
              className="card-lift group flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  {n.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays className="size-3.5" />
                  {n.date}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{n.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{n.text}</p>
               <Dialog>
                 <DialogTrigger asChild>
                   <Button variant="link" className="mt-5 h-auto justify-start gap-1.5 p-0 text-accent">
                     Batafsil
                     <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                   </Button>
                 </DialogTrigger>
                 <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto p-0 sm:rounded-2xl">
                   <img
                     src={NEWS_IMAGES[n.image as keyof typeof NEWS_IMAGES]}
                     alt={n.title}
                     className="aspect-[16/8] w-full object-cover"
                   />
                   <div className="px-6 pb-7 sm:px-8">
                     <div className="mb-4 flex flex-wrap items-center gap-3">
                       <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{n.tag}</span>
                       <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                         <CalendarDays className="size-3.5" />{n.date}
                       </span>
                     </div>
                     <DialogHeader>
                       <DialogTitle className="pr-6 text-xl leading-snug sm:text-2xl">{n.title}</DialogTitle>
                       <DialogDescription className="pt-3 text-left leading-7">{n.fullText}</DialogDescription>
                     </DialogHeader>
                   </div>
                 </DialogContent>
               </Dialog>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
