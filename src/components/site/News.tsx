import { CalendarDays, ArrowUpRight } from "lucide-react";
import { NEWS } from "./data";

export function News() {
  return (
    <section id="yangiliklar" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-widest text-accent uppercase">Yangiliklar</p>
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
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                Batafsil
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
