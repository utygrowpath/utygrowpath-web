"use client";

import Image from "next/image";

const SEASON4_MOTIF = "/images/2026/season4/motif";

type TalentIconType = "band" | "vocal" | "dance" | "tradisional" | "comedy";

const TALENT_ITEMS: {
  id: string;
  title: string;
  badge: string;
  description: string;
  motif: string;
  icon: TalentIconType;
  variant: "maroon" | "blue" | "light" | "green";
  span: string;
  formUrl: string;
  motifClassName?: string;
}[] = [
  {
    id: "solo-vocal",
    title: "Solo Vocal",
    badge: "Open Talent",
    description:
      "Tunjukkan skill bernyanyimu di atas panggung dan menangkan hadiahnya.",
    motif: `${SEASON4_MOTIF}/motif3.png`,
    icon: "vocal",
    variant: "light",
    span: "lg:col-span-4",
    formUrl: "https://forms.gle/NET5W8WLNbtaYgjY6",
  },
  {
    id: "band",
    title: "Band",
    badge: "Open Talent",
    description:
      "Tampilkan musikalitas terbaikmu di panggung UTY Growpath Season 4.",
    motif: `${SEASON4_MOTIF}/motif2.png`,
    icon: "band",
    variant: "maroon",
    span: "lg:col-span-5",
    formUrl: "https://forms.gle/NET5W8WLNbtaYgjY6",
    motifClassName: "-right-6 -top-6 w-36",
  },
  {
    id: "tari-tradisional",
    title: "Tari Tradisional",
    badge: "Open Talent",
    description:
      "Tampilkan tarian terbaikmu dan meriahkan panggung expo.",
    motif: `${SEASON4_MOTIF}/motif6.svg`,
    icon: "tradisional",
    variant: "blue",
    span: "lg:col-span-3",
    formUrl: "https://forms.gle/NET5W8WLNbtaYgjY6",
    motifClassName: "-right-6 -top-6 w-30",
  },
  {
    id: "modern-dance",
    title: "Modern Dance",
    badge: "Open Talent",
    description:
      "Bawa koreografimu ke panggung dan tunjukkan lewat setiap gerakan.",
    motif: `${SEASON4_MOTIF}/motif4.svg`,
    icon: "dance",
    variant: "light",
    span: "lg:col-span-4",
    formUrl: "https://forms.gle/NET5W8WLNbtaYgjY6",
    motifClassName: "-right-6 -bottom-6 w-36",
  },
  {
    id: "stand-up-comedy",
    title: "Stand Up Comedy",
    badge: "Open Talent",
    description:
      "Siapkan materi, ambil mikrofon, dan beraksilah.",
    motif: `${SEASON4_MOTIF}/motif5.svg`,
    icon: "comedy",
    variant: "green",
    span: "lg:col-span-3",
    formUrl: "https://forms.gle/NET5W8WLNbtaYgjY6",
    motifClassName: "-right-6 -bottom-6 w-36",
  },
];

export function OpenTalentSection() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {TALENT_ITEMS.map((item, idx) => {
          const isMaroon = item.variant === "maroon";
          const isBlue = item.variant === "blue";
          const isDark = isMaroon || isBlue;
          const isComedy = item.id === "stand-up-comedy";

          const orderClass =
            item.id === "band"
              ? "lg:order-1"
              : item.id === "tari-tradisional"
                ? "lg:order-2"
                : item.id === "solo-vocal"
                  ? "lg:order-3"
                  : item.id === "modern-dance"
                    ? "lg:order-4"
                    : "lg:order-5";

          return (
            <article
              key={item.id}
              data-reveal-item="up"
              className={`group relative flex ${orderClass} ${
                idx < 2 ? "min-h-[210px]" : "min-h-[190px]"
              } flex-col justify-between overflow-hidden rounded-3xl border border-[#d4ad54]/30 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${item.span} ${
                isMaroon
                  ? "bg-gradient-to-br from-[#8d493a] to-[#6e3529] text-white shadow-lg hover:shadow-2xl"
                  : isBlue
                    ? "border-[#2b527d]/30 bg-gradient-to-br from-[#2b527d] to-[#1e3c5d] text-white"
                    : item.variant === "green"
                      ? "border-[#2f684a]/30 bg-gradient-to-br from-[#C5A12D] to-[#9A7A1C] text-white"
                      : "bg-[#fffdf8] text-[#30302f] hover:border-[#8d493a]/40"
              }`}
            >
              <Image
                src={item.motif}
                width={200}
                height={200}
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute ${item.motifClassName ?? "-right-8 -top-8 w-36"} transition-transform duration-500 group-hover:scale-110 ${
                  isDark ? "opacity-20 group-hover:opacity-30" : "opacity-15 group-hover:opacity-25"
                }`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      isDark
                        ? "bg-white/20 text-white backdrop-blur-sm"
                        : isComedy
                          ? "bg-black/20 text-white"
                          : "bg-[#8d493a]/10 text-[#8d493a]"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isDark
                        ? "bg-white/15 text-white backdrop-blur-sm"
                        : isComedy
                          ? "bg-black/20 text-white"
                          : "bg-[#8d493a]/10 text-[#8d493a]"
                    }`}
                  >
                    <TalentIcon type={item.icon} />
                  </div>
                </div>

                <h3
                  className={`mt-5 text-xl font-bold tracking-tight ${
                    isDark
                      ? "text-white"
                      : isComedy
                        ? "text-white"
                        : "text-[#30302f]"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                    isDark
                      ? "text-white/85"
                      : isComedy
                        ? "text-white"
                        : "text-[#625b54]"
                  }`}
                >
                  {item.description}
                </p>
              </div>

            </article>
          );
        })}

        {/* Card 6: CTA Card di dalam Bento Grid */}
        <article data-reveal-item="up" className="order-4 group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-3xl border border-[#d4ad54]/30 bg-gradient-to-br from-[#8d493a] to-[#6e3529] p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-7 lg:col-span-5">
          <Image
            src={`${SEASON4_MOTIF}/motif2.png`}
            width={200}
            height={200}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -bottom-3 w-36 opacity-20 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-30"
          />

          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              Pendaftaran
            </span>
            <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
              Siap Tampil di Panggung?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
              Daftarkan dirimu atau timmu sekarang.
            </p>
          </div>

          <div className="relative z-10 mt-5">
            <a
              href="https://forms.gle/NET5W8WLNbtaYgjY6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#8d493a] shadow transition-all duration-200 hover:bg-[#fff9f0] active:scale-95 sm:text-sm"
            >
              Daftar Open Talent
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}

function TalentIcon({ type }: { type: TalentIconType }) {
  switch (type) {
    case "band":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
          <path d="M12 18V6l8-2v12" />
        </svg>
      );
    case "vocal":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
      );
    case "dance":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
        </svg>
      );
    case "tradisional":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z" />
        </svg>
      );
    case "comedy":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" x2="9.01" y1="9" y2="9" />
          <line x1="15" x2="15.01" y1="9" y2="9" />
        </svg>
      );
  }
}
