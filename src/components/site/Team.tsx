import { Award, BadgeCheck, UserRound } from "lucide-react";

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
        <div className="mt-8 grid max-w-5xl gap-4 grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, index) => (
            <article key={`${member.role}-${index}`} className="card-lift overflow-hidden rounded-2xl border border-border bg-card">
              <div className="flex aspect-[16/9] items-center justify-center bg-secondary">
                <div className="flex size-16 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
                  <UserRound className="size-8" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold text-accent">NAMUNA PROFIL</p>
                <h3 className="mt-1 text-base font-semibold">{member.name}</h3>
                <p className="mt-0.5 min-h-8 text-xs text-muted-foreground">{member.role}</p>
                <div className="mt-3 flex items-start gap-2 border-t border-border pt-3 text-xs">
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