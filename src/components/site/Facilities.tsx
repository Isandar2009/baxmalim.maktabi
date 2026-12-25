import { useState } from "react";
import { FlaskConical, Bot, MonitorSmartphone, BookOpen, Dumbbell, Sparkles, CheckCircle2 } from "lucide-react";
import labImg from "@/assets/lab.jpg";
import roboticsImg from "@/assets/robotics.jpg";
import library1 from "@/assets/library-1.jpg";
import library2 from "@/assets/library-2.jpg";
import library3 from "@/assets/library-3.jpg";
import sport1 from "@/assets/sport-1.jpg";
import sport2 from "@/assets/sport-2.jpg";
import sport3 from "@/assets/sport-3.jpg";
import it1 from "@/assets/it-1.jpg";
import it2 from "@/assets/it-2.png";
import it3 from "@/assets/it-3.png";
import { AnimatedHeading } from "./motion";

const ITEMS = [
  {
    id: "it",
    icon: MonitorSmartphone,
    name: "Informatika va IT",
    title: "Zamonaviy informatika va dasturlash markazi",
    text: "O'quvchilar uchun zamonaviy kompyuterlar, yuqori tezlikdagi optik internet, dasturlash va algoritmik bilimlarni amalda chuqur egallash uchun to'liq jihozlangan xona.",
    features: ["Zamonaviy monoblok kompyuterlar", "Yuqori tezlikdagi internet", "Dasturlash muhitlari", "Interaktiv amaliy darslar"],
    image: it2,
    gallery: [it1, it3],
  },
  {
    id: "lib",
    icon: BookOpen,
    name: "Kutubxona",
    title: "Boy kitob fondiga ega zamonaviy kutubxona",
    text: "O'quvchilar uchun tinch va qulay mutolaa muhiti, boy adabiyotlar fondi, ensiklopediyalar va fan olimpiadalariga tayyorgarlik zonalari.",
    features: ["5,000+ kitob fondi", "Olimpiada adabiyotlari", "Elektron & an'anaviy zallar", "Qulay mutolaa stollari"],
    image: library1,
    gallery: [library2, library3],
  },
  {
    id: "sport",
    icon: Dumbbell,
    name: "Sport zali",
    title: "Keng va zamonaviy yopiq sport majmuasi",
    text: "O'quvchilar salomatligi va jismoniy tarbiyasi uchun voleybol, basketbol, mini-futbol va sport to'garaklari uchun barcha qulayliklarga ega keng maydon.",
    features: ["Voleybol va basketbol maydoni", "Mini-futbol darvozalari", "Professional sport to'rlari", "Dush va kiyinish xonalari"],
    image: sport3,
    gallery: [sport1, sport2],
  },
  {
    id: "lab",
    icon: FlaskConical,
    name: "Laboratoriyalar",
    title: "Zamonaviy kimyo va biologiya laboratoriyalari",
    text: "Xalqaro ta'lim standartlariga javob beruvchi optik mikroskoplar, laboratoriya idishlari, kimyoviy reagentlar va o'quvchilar xavfsizligini ta'minlovchi shamollatish tizimlari bilan to'liq jihozlangan.",
    features: ["Optik mikroskoplar", "Reaktivlar to'plami", "Amaliy tadqiqot stollari", "Xavfsizlik tizimi"],
    image: labImg,
  },
  {
    id: "robot",
    icon: Bot,
    name: "Robototexnika",
    title: "Robototexnika va muhandislik to'garagi",
    text: "O'quvchilar Arduino, mikrokontrollerlar, datchiklar va mexatronika vositalari yordamida dasturlash va avtomatlashtirish asoslarini amalda yaratadilar.",
    features: ["Arduino modullari", "LEGO Mindstorms", "3D modellashtirish", "Musobaqa maydoni"],
    image: roboticsImg,
  },
];

export function Facilities() {
  const [active, setActive] = useState(ITEMS[0]!);
  const [activeImg, setActiveImg] = useState<string>(ITEMS[0]!.image);

  const handleSelect = (item: typeof ITEMS[0]) => {
    setActive(item);
    setActiveImg(item.image);
  };

  return (
    <section id="imkoniyatlar" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Infratuzilma va sharoitlar
          </span>
          <AnimatedHeading
            text="Maktabimizdagi zamonaviy imkoniyatlar"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            O'quvchilarimizning nazariy bilimlarini amaliyotda mustahkamlash uchun yaratilgan qulay shart-sharoitlar bilan tanishing.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {ITEMS.map((item) => {
            const isActive = active.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/25 scale-105"
                    : "border border-border/80 bg-card hover:bg-secondary text-foreground/80"
                }`}
              >
                <item.icon className="size-4" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Showcase Grid */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-xl">
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Left: Visual Gallery */}
            <div className="lg:col-span-7 bg-slate-950 p-4 sm:p-6 flex flex-col justify-between">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
                <img
                  key={activeImg}
                  src={activeImg}
                  alt={active.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-3 left-3 rounded-full bg-slate-950/70 border border-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {active.name}
                </div>
              </div>

              {/* Thumbnails if available */}
              {"gallery" in active && Array.isArray(active.gallery) && (
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveImg(active.image)}
                    className={`relative h-16 w-24 overflow-hidden rounded-xl border-2 transition ${
                      activeImg === active.image ? "border-emerald-400 scale-105" : "border-white/20 opacity-70"
                    }`}
                  >
                    <img src={active.image} alt="thumbnail" className="size-full object-cover" />
                  </button>
                  {active.gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImg(src)}
                      className={`relative h-16 w-24 overflow-hidden rounded-xl border-2 transition ${
                        activeImg === src ? "border-emerald-400 scale-105" : "border-white/20 opacity-70"
                      }`}
                    >
                      <img src={src} alt={`thumbnail-${i}`} className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info & Features */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <active.icon className="size-5" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Ixtisoslashgan jihozlar
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold sm:text-3xl text-foreground leading-snug">
                  {active.title}
                </h3>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {active.text}
                </p>

                {/* Features Checklist */}
                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Mavjud imkoniyatlar:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {active.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 rounded-xl bg-secondary/60 p-2.5 text-xs font-medium text-foreground">
                        <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/80">
                <a
                  href="#qabul"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition hover:opacity-95"
                >
                  <Sparkles className="size-4" />
                  Ushbu muhitda ta'lim olish
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
