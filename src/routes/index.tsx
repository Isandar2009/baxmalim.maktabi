import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Specializations } from "@/components/site/Specializations";
import { About } from "@/components/site/About";
import { Facilities } from "@/components/site/Facilities";
import { News } from "@/components/site/News";
import { Admission } from "@/components/site/Admission";
import { Team } from "@/components/site/Team";
import { Achievements } from "@/components/site/Achievements";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { AmbientGlow, Reveal } from "@/components/site/motion";

const title = "Baxmal tumani ixtisoslashtirilgan maktabi";
const description =
  "2022-yilda tashkil etilgan Baxmal tumani ixtisoslashtirilgan maktabi: matematika, fizika, kimyo va biologiya yo'nalishlari, 330 o'quvchi, 36 pedagog, respublika reytingida 24-o'rin.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${title} — Aniq va tabiiy fanlar` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const sections = [Specializations, About, Team, Facilities, News, Admission, Faq, Contact];
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen scroll-smooth overflow-x-clip bg-background">
        <AmbientGlow />
        <div className="relative">
        <Header />
        <main>
          <Hero />
          <Stats />
          {sections.slice(0, 4).map((S, i) => (
            <Reveal key={i}>
              <S />
            </Reveal>
          ))}
          <Achievements />
          {sections.slice(4).map((S, i) => (
            <Reveal key={i + 4}>
              <S />
            </Reveal>
          ))}
        </main>
        <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
