import { MessageSquare, Send, PhoneCall } from "lucide-react";
import { AnimatedHeading } from "./motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SCHOOL } from "./data";

const FAQS = [
  {
    question: "Maktabga qaysi sinflardan qabul qilinadi?",
    answer: "Asosiy imtihonlar 4-sinfni bitirgan o'quvchilar uchun Aniq fanlar (5-sinfga), 6-sinfni bitirganlar uchun Tabiiy fanlar (7-sinfga) yo'nalishlarida o'tkaziladi. Har o'quv yili boshida qabul qilinadigan sinflar soni va kvotalar rasmiy e'lon qilinadi.",
  },
  {
    question: "Kirish sinovlari qaysi fanlardan o'tkaziladi?",
    answer: "Aniq fanlar yo'nalishiga kiruvchilar Matematika, Fizika (yoki mantiqiy savollar) hamda Ingliz tili; Tabiiy fanlar yo'nalishiga esa Kimyo, Biologiya va Ingliz tili fanlaridan test topshiradilar.",
  },
  {
    question: "Ariza topshirish uchun qanday hujjatlar talab etiladi?",
    answer: "O'quvchining tug'ilganlik haqida guvohnomasi, ta'lim olayotgan maktabidan belgilangan namunadagi ma'lumotnoma (baholar tabeli bilan) va 3x4 hajmdagi fotosuratlar talab etiladi.",
  },
  {
    question: "Maktabda o'quvchilar uchun laboratoriyalar bormi?",
    answer: "Ha! Maktabimizda barcha xalqaro standartlarga javob beruvchi maxsus Kimyo va Biologiya laboratoriyalari, Robototexnika to'garagi hamda kompyuterlar bilan jihozlangan IT markazi mavjud.",
  },
  {
    question: "Xalqaro va milliy sertifikatlar olishga tayyorlanadimi?",
    answer: "Albatta. Maktabimizda o'quvchilar IELTS, CEFR, SAT va fanlar bo'yicha Milliy sertifikat imtihonlariga maxsus to'garaklar orqali intensiv tayyorlanadi. Hozirda 37 nafar o'quvchimiz xalqaro sertifikatga ega.",
  },
  {
    question: "Qabul bo'yicha qo'shimcha savollarni qayerga yo'llash mumkin?",
    answer: "Maktab qabul komissiyasiga to'g'ridan-to'g'ri telefon qilish, Telegram kanalimizga yozish yoki quyidagi 'Murojaat qoldirish' shaklini to'ldirish orqali to'liq javob olishingiz mumkin.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left info box */}
          <div className="lg:col-span-5">
            <span className="glow-badge text-[11px] font-bold text-emerald-600 sm:text-xs dark:text-emerald-400">
              Savol-Javob
            </span>
            <AnimatedHeading
              text="Tez-tez beriladigan savollar"
              className="mt-3 text-[clamp(1.5rem,6.5vw,2.1rem)] leading-tight font-extrabold sm:text-4xl lg:text-5xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
              Qabul jarayoni, ta'lim yo'nalishlari va maktab sharoitlari bo'yicha ota-onalar va o'quvchilarni eng ko'p qiziqtirgan savollarga javoblar.
            </p>

            {/* Quick Support Card */}
            <div className="mt-6 rounded-3xl border border-border/80 bg-card p-5 shadow-xl sm:mt-8 sm:p-6">
              <h4 className="flex items-center gap-2 text-sm font-bold text-foreground sm:text-base">
                <MessageSquare className="size-5 shrink-0 text-emerald-500" />
                Savolingizga javob topmadingizmi?
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Maktabimiz ma'muriyati va qabul komissiyasi sizga yordam berishga doim tayyor.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:mt-5">
                <a
                  href="https://t.me/bakhmal_im"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-xs font-bold text-white shadow-md shadow-emerald-500/20 transition active:scale-[0.98] hover:opacity-95"
                >
                  <Send className="size-4 shrink-0" />
                  Telegram orqali savol berish
                </a>
                <a
                  href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border bg-secondary/80 px-4 py-2.5 text-xs font-bold text-foreground transition active:bg-secondary hover:bg-secondary"
                >
                  <PhoneCall className="size-4 shrink-0 text-emerald-500" />
                  Qabulxonaga qo'ng'iroq qilish
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="space-y-3 sm:space-y-3.5">
              {FAQS.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`faq-${index}`}
                  className="overflow-hidden rounded-2xl border border-border/80 bg-card px-4 shadow-sm transition-all duration-200 data-[state=open]:border-emerald-500/40 data-[state=open]:shadow-md sm:px-6"
                >
                  <AccordionTrigger className="min-h-[56px] gap-2 py-3.5 text-left text-sm font-bold text-foreground hover:text-emerald-600 hover:no-underline sm:py-4 sm:text-base dark:hover:text-emerald-400">
                    <span className="flex items-center gap-2.5 text-left sm:gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        0{index + 1}
                      </span>
                      <span className="leading-snug">{item.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-1 pr-1 pb-4 pl-2 text-sm leading-relaxed text-muted-foreground sm:pr-2 sm:pb-5 sm:pl-10">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}