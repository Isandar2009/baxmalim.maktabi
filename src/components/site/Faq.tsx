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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left info box */}
          <div className="lg:col-span-5">
            <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Savol-Javob
            </span>
            <AnimatedHeading
              text="Tez-tez beriladigan savollar"
              className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
            />
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Qabul jarayoni, ta'lim yo'nalishlari va maktab sharoitlari bo'yicha ota-onalar va o'quvchilarni eng ko'p qiziqtirgan savollarga javoblar.
            </p>

            {/* Quick Support Card */}
            <div className="mt-8 rounded-3xl border border-border/80 bg-card p-6 shadow-xl">
              <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                <MessageSquare className="size-5 text-emerald-500" />
                Savolingizga javob topmadingizmi?
              </h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Maktabimiz ma'muriyati va qabul komissiyasi sizga yordam berishga doim tayyor.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href="https://t.me/bakhmal_im"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-xs font-bold text-white shadow-md shadow-emerald-500/20 transition hover:opacity-95"
                >
                  <Send className="size-4" />
                  Telegram orqali savol berish
                </a>
                <a
                  href={`tel:${SCHOOL.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/80 px-4 py-2.5 text-xs font-bold text-foreground transition hover:bg-secondary"
                >
                  <PhoneCall className="size-4 text-emerald-500" />
                  Qabulxonaga qo'ng'iroq qilish
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="space-y-3.5">
              {FAQS.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`faq-${index}`}
                  className="overflow-hidden rounded-2xl border border-border/80 bg-card px-5 sm:px-6 shadow-sm transition-all duration-200 data-[state=open]:border-emerald-500/40 data-[state=open]:shadow-md"
                >
                  <AccordionTrigger className="py-4 text-left font-bold text-foreground text-sm sm:text-base hover:no-underline hover:text-emerald-600 dark:hover:text-emerald-400">
                    <span className="flex items-center gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        0{index + 1}
                      </span>
                      <span>{item.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pt-1 text-sm text-muted-foreground leading-relaxed pl-10 pr-2">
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