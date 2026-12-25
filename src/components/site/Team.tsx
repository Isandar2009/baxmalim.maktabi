import { useState, useMemo } from "react";
import { Award, BadgeCheck, Search, Globe, FileCheck2, UserRound, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { AnimatedHeading } from "./motion";
import { TEACHERS_LIST, type Teacher } from "./teachersData";

type FilterTab = "all" | "rahbariyat" | "aniq" | "tabiiy" | "tillar" | "ijtimoiy" | "xalqaro" | "oliy";

export function Team() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  // Filter teachers based on tab and search query
  const filteredTeachers = useMemo(() => {
    return TEACHERS_LIST.filter((teacher) => {
      // Tab filter
      let matchesTab = true;
      if (activeTab === "rahbariyat") matchesTab = teacher.department === "rahbariyat";
      else if (activeTab === "aniq") matchesTab = teacher.department === "aniq";
      else if (activeTab === "tabiiy") matchesTab = teacher.department === "tabiiy";
      else if (activeTab === "tillar") matchesTab = teacher.department === "tillar";
      else if (activeTab === "ijtimoiy") matchesTab = teacher.department === "ijtimoiy";
      else if (activeTab === "xalqaro") matchesTab = teacher.certificate?.type === "xalqaro";
      else if (activeTab === "oliy") matchesTab = teacher.category === "Oliy toifa";

      // Search filter
      const query = search.toLowerCase().trim();
      if (!query) return matchesTab;

      const matchesSearch =
        teacher.name.toLowerCase().includes(query) ||
        teacher.subject.toLowerCase().includes(query) ||
        teacher.role.toLowerCase().includes(query) ||
        (teacher.certificate?.title && teacher.certificate.title.toLowerCase().includes(query)) ||
        (teacher.certificate?.score && teacher.certificate.score.toLowerCase().includes(query));

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  // Display subset unless expanded or searching
  const displayedTeachers = useMemo(() => {
    if (showAll || search.trim() !== "" || activeTab !== "all") {
      return filteredTeachers;
    }
    return filteredTeachers.slice(0, 12);
  }, [filteredTeachers, showAll, search, activeTab]);

  // Get initials for avatar
  const getInitials = (name: string) => {
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Color theme per department
  const getDeptColor = (dept: Teacher["department"]) => {
    switch (dept) {
      case "rahbariyat":
        return "from-slate-800 to-indigo-950 text-indigo-300 border-indigo-500/30";
      case "aniq":
        return "from-blue-600/90 to-cyan-700/90 text-cyan-300 border-cyan-500/30";
      case "tabiiy":
        return "from-emerald-600/90 to-teal-800/90 text-emerald-300 border-emerald-500/30";
      case "tillar":
        return "from-purple-600/90 to-pink-800/90 text-pink-300 border-pink-500/30";
      case "ijtimoiy":
        return "from-amber-600/90 to-orange-800/90 text-amber-300 border-amber-500/30";
      default:
        return "from-slate-700 to-slate-900 text-slate-300 border-slate-600";
    }
  };

  return (
    <section id="jamoa" className="section-pad relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="glow-badge text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Pedagogik Tarkib
          </span>
          <AnimatedHeading
            text="Maktabimizning malakali o'qituvchilar jamoasi"
            className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl"
          />
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Baxmal tumani ixtisoslashtirilgan maktabining barcha rahbar va pedagog xodimlari haqida tasdiqlangan ma'lumotlar.
          </p>
        </div>

        {/* Stats Summary Bar */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-4">
          <div className="rounded-2xl border border-border/80 bg-card p-4 text-center shadow-sm">
            <p className="font-display text-2xl sm:text-3xl font-black text-foreground">{TEACHERS_LIST.length}</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">Jami o'qituvchilar</p>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center shadow-sm">
            <p className="font-display text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">26</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">Oliy toifali ustozlar</p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 text-center shadow-sm">
            <p className="font-display text-2xl sm:text-3xl font-black text-cyan-600 dark:text-cyan-400">13</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">Xalqaro sertifikatli</p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-center shadow-sm">
            <p className="font-display text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">12+</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-medium">Milliy sertifikatli</p>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mt-10 space-y-4">
          {/* Live Search Input */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="O'qituvchi ismi, fani yoki sertifikati (IELTS, SAT, GRE)..."
              className="w-full rounded-2xl border border-border/80 bg-card pl-11 pr-4 py-3 text-sm font-medium outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground hover:text-foreground"
              >
                Tozalash
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: "all", label: "Barchasi", count: TEACHERS_LIST.length },
              { id: "rahbariyat", label: "Rahbariyat", count: 3 },
              { id: "aniq", label: "Aniq fanlar", count: 13 },
              { id: "tabiiy", label: "Tabiiy fanlar", count: 5 },
              { id: "tillar", label: "Tillar", count: 13 },
              { id: "ijtimoiy", label: "Ijtimoiy & San'at", count: 4 },
              { id: "xalqaro", label: "🎓 Xalqaro sertifikat", count: 13 },
              { id: "oliy", label: "⭐ Oliy toifa", count: 26 },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as FilterTab);
                  setShowAll(true);
                }}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20 scale-105"
                    : "border border-border/80 bg-card hover:bg-secondary text-foreground/75"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    activeTab === tab.id ? "bg-white/20 text-white" : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Teachers Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedTeachers.map((teacher) => {
            const isOliy = teacher.category === "Oliy toifa";
            const isBirinchi = teacher.category === "Birinchi toifa";
            const isLeader = teacher.category === "Rahbariyat";

            return (
              <article
                key={teacher.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card p-5 shadow-sm transition-all duration-300 hover:border-emerald-500/40 hover:shadow-xl hover:-translate-y-1"
              >
                <div>
                  {/* Top Avatar & Badges */}
                  <div className="flex items-start justify-between gap-3">
                    {/* Avatar (placeholder or image) */}
                    <div className="relative">
                      {teacher.image ? (
                        <img
                          src={teacher.image}
                          alt={teacher.name}
                          className="size-14 rounded-2xl object-cover ring-2 ring-emerald-500/30"
                        />
                      ) : (
                        <div
                          className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${getDeptColor(
                            teacher.department
                          )} font-display text-base font-extrabold text-white shadow-md shadow-slate-900/10`}
                        >
                          {getInitials(teacher.name)}
                        </div>
                      )}
                    </div>

                    {/* Category pill */}
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase ${
                        isLeader
                          ? "bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/20"
                          : isOliy
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                          : isBirinchi
                          ? "bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                          : "bg-slate-500/15 text-slate-700 dark:text-slate-300 border border-slate-500/20"
                      }`}
                    >
                      {teacher.category}
                    </span>
                  </div>

                  {/* Name and Subject */}
                  <div className="mt-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {teacher.subject}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-foreground leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {teacher.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground font-medium">
                      {teacher.role}
                    </p>
                  </div>
                </div>

                {/* Certificate Footer */}
                <div className="mt-5 pt-3.5 border-t border-border/70">
                  {teacher.certificate ? (
                    <div
                      className={`flex items-start gap-2 rounded-xl p-2 text-xs font-semibold ${
                        teacher.certificate.type === "xalqaro"
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25"
                          : "bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25"
                      }`}
                    >
                      {teacher.certificate.type === "xalqaro" ? (
                        <Globe className="size-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <FileCheck2 className="size-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold truncate text-[11px] leading-tight">
                          {teacher.certificate.title}
                        </p>
                        {teacher.certificate.score && (
                          <p className="text-[10px] opacity-90 truncate mt-0.5">
                            {teacher.certificate.score}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground/80 py-1">
                      <BadgeCheck className="size-3.5 text-emerald-500" />
                      <span className="text-[11px] font-medium">Mutaxassis pedagog</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty state if search found nothing */}
        {filteredTeachers.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-border bg-card/50 p-12 text-center">
            <UserRound className="size-12 mx-auto text-muted-foreground/60 mb-3" />
            <h4 className="text-base font-bold text-foreground">Hech qanday o'qituvchi topilmadi</h4>
            <p className="text-xs text-muted-foreground mt-1">
              Qidiruv so'zini o'zgartirib yoki boshqa filtrni tanlab ko'ring.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveTab("all");
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-secondary px-4 py-2 text-xs font-bold text-foreground hover:bg-emerald-500 hover:text-white transition"
            >
              Barcha o'qituvchilarni ko'rish
            </button>
          </div>
        )}

        {/* "Barchasini ko'rsatish" button when collapsed */}
        {activeTab === "all" && !search && !showAll && filteredTeachers.length > 12 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-105"
            >
              <Sparkles className="size-4" />
              Barcha ustozlarni ko'rsatish (Jami 38 nafar)
              <ChevronDown className="size-4" />
            </button>
          </div>
        )}

        {/* "Qisqartirish" button if expanded */}
        {activeTab === "all" && !search && showAll && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-5 py-2.5 text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-secondary transition"
            >
              Kamroq ko'rsatish
              <ChevronUp className="size-4" />
            </button>
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground shadow-sm">
            <Award className="size-4 text-emerald-500" />
            Rasmiy ma'lumot: 2026-yil holatiga ko'ra pedagoglarning toifa va sertifikatlari ro'yxati asosida.
          </p>
        </div>
      </div>
    </section>
  );
}