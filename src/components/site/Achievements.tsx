import { useEffect, useState } from "react";
import { Medal, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import lab from "@/assets/lab.jpg";
import library from "@/assets/library.jpg";
import robotics from "@/assets/robotics.jpg";
import hero from "@/assets/hero-school.jpg";
import { AnimatedHeading, Parallax, Reveal, TiltCard } from "./motion";

const PHOTOS = [robotics, lab, library, hero];
const ACHIEVEMENTS = [
  { name: "O'quvchi ismi", result: "Viloyat fan olimpiadasi — 1-o'rin", subject: "Matematika", year: "2026" },
  { name: "O'quvchi ismi", result: "Viloyat fan olimpiadasi — sovrinli o'rin", subject: "Fizika", year: "2026" },
  { name: "Sertifikat sohibi", result: "Xalqaro sertifikat — yuqori natija", subject: "Ingliz tili", year: "2026" },
  { name: "Sertifikat sohibi", result: "Milliy sertifikat — yuqori natija", subject: "Biologiya", year: "2026" },
];

export function Achievements() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section id="yutuqlar" className="section-pad surface-navy relative overflow-hidden">
      <Parallax speed={90} className="pointer-events-none absolute top-8 right-10 opacity-10"><Trophy className="size-44" /></Parallax>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="glow-badge text-xs font-semibold tracking-widest text-emerald-soft uppercase">Faxrimiz</p>
          <AnimatedHeading text="Yutuqlarimiz" className="mt-3 text-3xl font-bold sm:text-4xl" />
          <p className="mt-4 text-sm text-white/70">Olimpiada g'oliblari va faol sertifikat sohiblari. Hozirgi kartalar namuna ma'lumotlardan iborat.</p>
        </div>
        <Reveal>
        <Carousel setApi={setApi} opts={{ align: "start" }} className="mt-10">
          <CarouselContent>
            {ACHIEVEMENTS.map((item, index) => (
              <CarouselItem key={`${item.subject}-${index}`} className="sm:basis-1/2 lg:basis-1/3">
                <TiltCard className="h-full"><article className="h-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={PHOTOS[index % PHOTOS.length]} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
                    <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-lg"><Trophy className="size-5" /></span>
                    <span className="absolute top-3 right-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-muted-foreground">Namuna</span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-accent">{item.subject} · {item.year}</p>
                    <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
                    <p className="mt-3 flex gap-2 text-sm text-muted-foreground"><Medal className="mt-0.5 size-4 shrink-0 text-accent" />{item.result}</p>
                  </div>
                </article></TiltCard>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious aria-label="Oldingi yutuq" className="top-auto right-12 bottom-[-4.2rem] left-auto size-10 border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white disabled:opacity-40" />
          <CarouselNext aria-label="Keyingi yutuq" className="top-auto right-0 bottom-[-4.2rem] size-10 border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white disabled:opacity-40" />
        </Carousel>
        </Reveal>
        <div className="mt-8 flex gap-2" aria-label="Slayd tanlash">
          {ACHIEVEMENTS.map((item, index) => (
            <Button
              key={`${item.subject}-dot`}
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`${index + 1}-yutuqni ko'rsatish`}
              aria-current={selected === index}
              onClick={() => api?.scrollTo(index)}
              className="size-6 hover:bg-white/10"
            >
              <span className={`block size-2 rounded-full ${selected === index ? "bg-emerald-soft" : "bg-white/35"}`} />
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}