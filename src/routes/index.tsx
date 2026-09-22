import { createFileRoute } from "@tanstack/react-router";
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
  return (
    <div className="min-h-screen scroll-smooth bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Specializations />
        <About />
        <Team />
        <Facilities />
        <Achievements />
        <News />
        <Admission />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
