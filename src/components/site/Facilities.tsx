import { useState } from "react";
import { FlaskConical, Bot, MonitorSmartphone, BookOpen, Dumbbell } from "lucide-react";
import labImg from "@/assets/lab.jpg";
import roboticsImg from "@/assets/robotics.jpg";
import lib1 from "@/assets/lib-1.png.asset.json";
import lib2 from "@/assets/lib-2.webp.asset.json";
import lib3 from "@/assets/lib-3.webp.asset.json";
import sport2 from "@/assets/sport-2.png.asset.json";
import sport3 from "@/assets/sport-3.png.asset.json";
import sport4 from "@/assets/sport-4.png.asset.json";
import it5 from "@/assets/it-5.png.asset.json";
import it6 from "@/assets/it-6.png.asset.json";
import it7 from "@/assets/it-7.png.asset.json";

const ITEMS = [
  {
    id: "lab",
    icon: FlaskConical,
    title: "Zamonaviy kimyo va biologiya laboratoriyalari",
    text: "Amaliy tajribalar, mikroskopik kuzatishlar va tadqiqot ishlari uchun to'liq jihozlangan xonalar.",
    image: labImg,
  },
  {
    id: "robot",
    icon: Bot,
    title: "Robototexnika to'garagi",
    text: "O'quvchilar dasturlash, sensorlar va konstruksiya asoslarini amalda o'rganadi.",
    image: roboticsImg,
  },
  {
    id: "it",
    icon: MonitorSmartphone,
    title: "Axborot texnologiyalari xonasi",
    text: "Zamonaviy kompyuterlar, internet va raqamli ta'lim platformalari bilan ishlash imkoniyati.",
    image: it5.url,
    gallery: [it6.url, it7.url],
  },
  {
    id: "lib",
    icon: BookOpen,
    title: "Kutubxona",
    text: "Fan olimpiadalariga tayyorgarlik uchun boy adabiyotlar fondi va mustaqil ish zonalari.",
    image: lib1.url,
    gallery: [lib2.url, lib3.url],
  },
  {
    id: "sport",
    icon: Dumbbell,
    title: "Sport zali",
    text: "Jismoniy tarbiya, to'garaklar va maktab ichki musobaqalari uchun keng zal.",
    image: sport2.url,
    gallery: [sport3.url, sport4.url],
  },
];

export function Facilities() {
  const [active, setActive] = useState(ITEMS[0]!);

  return (
    <section id="imkoniyatlar" className="section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="glow-badge text-xs font-semibold tracking-widest text-accent uppercase">
          Infratuzilma va maktab hayoti
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Sharoit va imkoniyatlar</h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-3">
            {ITEMS.map((item) => {
              const isActive = active.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item)}
                  aria-pressed={isActive}
                  className={`w-full rounded-2xl border p-5 text-left transition-colors ${
                    isActive
                      ? "border-accent/40 bg-accent/10"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        isActive ? "bg-accent text-accent-foreground" : "bg-secondary"
                      }`}
                    >
                      <item.icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      {isActive && (
                        <p className="mt-1.5 text-sm text-muted-foreground">{item.text}</p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <img
              key={active.id}
              src={active.image}
              alt={active.title}
              loading="lazy"
              width={1200}
              height={800}
              className="h-64 w-full object-cover sm:h-80 lg:h-[26rem]"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold">{active.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{active.text}</p>
              {"gallery" in active && Array.isArray(active.gallery) && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {active.gallery.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt={active.title}
                      loading="lazy"
                      className="h-28 w-full rounded-xl object-cover sm:h-32"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
