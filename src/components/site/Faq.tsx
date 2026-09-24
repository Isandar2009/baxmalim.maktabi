import { CircleHelp } from "lucide-react";
import { AnimatedHeading, Stagger, StaggerItem, TiltCard } from "./motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  { question: "Maktabga qaysi sinflardan qabul qilinadi?", answer: "Asosiy imtihonlar 4-sinfni bitirganlar uchun Aniq fanlardan, 6-sinfni bitirganlar uchun Tabiiy fanlardan bo'ladi. Qabul qilinadigan sinflar va bo'sh o'rinlar har bir o'quv yili uchun rasmiy qabul e'lonida ko'rsatiladi. Aniq ma'lumot uchun maktab qabulxonasi bilan bog'laning." },
  { question: "Kirish sinovlari qaysi fanlardan o'tkaziladi?", answer: "Tanlangan yo'nalishga qarab matematika va fizika yoki kimyo va biologiya fanlaridan test topshiriqlari beriladi. Suhbat bosqichi ham o'tkazilishi mumkin." },
  { question: "Ariza topshirish uchun qanday hujjatlar kerak?", answer: "Talab qilinadigan hujjatlar ro'yxati qabul e'lonida beriladi. Odatda o'quvchining shaxsiy hujjatlari, maktab ma'lumotnomasi va ota-ona ma'lumotlari so'raladi." },
  { question: "Maktabda qaysi yo'nalishlar mavjud?", answer: "Aniq fanlar yo'nalishida matematika, fizika va ingliz tili; tabiiy fanlar yo'nalishida kimyo, biologiya va ingliz tili chuqurlashtirib o'qitiladi." },
  { question: "O'quvchilar uchun qanday qo'shimcha imkoniyatlar bor?", answer: "Zamonaviy laboratoriyalar, robototexnika to'garagi, axborot texnologiyalari xonasi, kutubxona va sport zali o'quvchilar ixtiyorida." },
  { question: "Qabul bo'yicha savolni qayerga yuborish mumkin?", answer: "Quyidagi murojaat shaklini to'ldiring yoki Aloqa bo'limidagi telefon va elektron pochta orqali maktab bilan bog'laning." },
];

export function Faq() {
  return (
    <section id="faq" className="section-pad">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
        <div>
          <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground"><CircleHelp className="size-6" /></span>
          <p className="mt-6 text-sm font-semibold tracking-widest text-accent uppercase">Savol-javob</p>
          <AnimatedHeading text="Tez-tez beriladigan savollar" className="mt-3 text-3xl font-bold sm:text-4xl" />
          <p className="mt-4 text-sm leading-7 text-muted-foreground">Qabul jarayoni, ta'lim yo'nalishlari va maktab hayoti bo'yicha qisqa javoblar.</p>
        </div>
        <Accordion type="single" collapsible className="border-t border-border">
          {FAQS.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="py-5 text-left text-base hover:no-underline">{item.question}</AccordionTrigger>
              <AccordionContent className="max-w-2xl pr-8 leading-7 text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}