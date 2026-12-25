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
        <div className="mx-auto max-w-3xl text-center">
          <span className="glow-badge text-[11px] font-bold text-emerald-600 sm:text-xs dark:text-emerald-400">
            Infratuzilma va sharoitlar
          </span>
          <AnimatedHeading
            text="Maktabimizdagi zamonaviy imkoniyatlar"
            className="mt-3 text-[clamp(1.5rem,6.5vw,2.1rem)] leading-tight font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-3 text-sm text-muted-foreground sm:mt-4 sm:text-lg">
            O'quvchilarimizning nazariy bilimlarini amaliyotda mustahkamlash uchun yaratilgan qulay shart-sharoitlar bilan tanishing.
          </p>
        </div>

        {/* Tab Buttons: horizontal swipe strip on mobile, centered wrap on sm+ */}
        <div className="no-scrollbar -mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {ITEMS.map((item) => {
            const isActive = active.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className={`flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-xs font-bold transition-all duration-300 active:scale-[0.98] sm:py-3 sm:text-sm ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/25 sm:scale-105"
                    : "border border-border/80 bg-card text-foreground/80 hover:bg-secondary"
                }`}
              >
                <item.icon className="size-4 shrink-0" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Showcase Grid */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-xl sm:mt-10">
          <div className="grid gap-0 lg:grid-cols-12">
            {/* Left: Visual Gallery */}
            <div className="flex flex-col justify-between bg-slate-950 p-3.5 sm:p-6 lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
                <img
                  key={activeImg}
                  src={activeImg}
                  alt={active.title}
                  loading="lazy"
                  className="animate-soft-fade size-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-3 left-3 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:text-xs">
                  {active.name}
                </div>
              </div>

              {/* Thumbnails if available */}
              {"gallery" in active && Array.isArray(active.gallery) && (
                <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1 sm:mt-4 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveImg(active.image)}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-16 sm:w-24 ${
                      activeImg === active.image ? "border-emerald-400" : "border-white/20 opacity-70"
                    }`}
                  >
                    <img src={active.image} alt={`${active.name} 1`} className="size-full object-cover" />
                  </button>
                  {active.gallery.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImg(src)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-16 sm:w-24 ${
                        activeImg === src ? "border-emerald-400" : "border-white/20 opacity-70"
                      }`}
                    >
                      <img src={src} alt={`${active.name} ${i + 2}`} className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info & Features */}
            <div key={active.id} className="animate-soft-fade flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <active.icon className="size-5" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground sm:text-xs">
                    Ixtisoslashgan jihozlar
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-foreground sm:text-2xl lg:text-3xl">
                  {active.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4">
                  {active.text}
                </p>

                {/* Features Checklist */}
                <div className="mt-5 space-y-2.5 sm:mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Mavjud imkoniyatlar:
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {active.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 rounded-xl bg-secondary/60 p-2.5 text-xs font-medium text-foreground">
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-border/80 pt-5 sm:mt-8 sm:pt-6">
                <a
                  href="#qabul"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition active:scale-[0.98] hover:opacity-95"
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
