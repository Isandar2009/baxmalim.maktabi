import { Award, BadgeCheck, Camera } from "lucide-react";
import heroImg from "@/assets/hero-school.jpg";

const TEAM = [
  { name: "Ism-familiya", role: "Maktab direktori", certification: "Rahbarlik sertifikati" },
  { name: "Ism-familiya", role: "Matematika fani o'qituvchisi", certification: "Xalqaro sertifikat" },
  { name: "Ism-familiya", role: "Fizika fani o'qituvchisi", certification: "Oliy toifali pedagog" },
  { name: "Ism-familiya", role: "Kimyo va biologiya fani o'qituvchisi", certification: "Milliy sertifikat" },
];

export function Team() {
  return (
    <section id="jamoa" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="glow-badge text-xs font-semibold tracking-widest text-accent uppercase">Bizning jamoa</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Rahbariyat va O'qituvchilar</h2>
          </div>
          <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground">Namuna ma'lumotlar</span>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, index) => (
            <article key={`${member.role}-${index}`} className="card-lift overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={heroImg} alt="" loading="lazy" className="size-full object-cover blur-[2px] scale-105" />
                <div className="surface-navy absolute inset-0 opacity-80" />
                <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4 text-xs font-medium text-navy-foreground">
                  <Camera className="size-4" /> Surat tez orada
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-accent">NAMUNA PROFIL</p>
                <h3 className="mt-2 text-lg font-semibold">{member.name}</h3>
                <p className="mt-1 min-h-10 text-sm text-muted-foreground">{member.role}</p>
                <div className="mt-4 flex items-start gap-2 border-t border-border pt-4 text-sm">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{member.certification}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Award className="size-4 text-accent" /> Ism, surat va sertifikatlar rasmiy ma'lumotlar kelgach yangilanadi.
        </p>
      </div>
    </section>
  );
}