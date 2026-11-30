"use client";

import { useState } from "react";

interface RundownSubItem {
  time?: string;
  duration?: string;
  detail: string;
}

interface RundownItem {
  id: string;
  time: string;
  duration?: string;
  title: string;
  detail?: string;
  accent?: "maroon" | "blue" | "gold" | "neutral";
  subItems?: RundownSubItem[];
}

const DAY_1_RUNDOWN: RundownItem[] = [
  { id: "d1-1", time: "07.30 - 08.30", duration: "60'", title: "Registrasi", detail: "Registrasi peserta & pengunjung", accent: "neutral" },
  { id: "d1-2", time: "08.30 - 08.40", duration: "10'", title: "UKM Show", detail: "UKM Campoer Seni Div. Tari Tradisional", accent: "blue" },
  { id: "d1-3", time: "08.40 - 08.50", duration: "10'", title: "Opening Acara", detail: "Pembukaan acara oleh MC", accent: "neutral" },
  {
    id: "d1-4",
    time: "08.50 - 09.20",
    duration: "30'",
    title: "Sesi Sambutan",
    accent: "maroon",
    subItems: [
      { detail: "Sambutan Ketua Pelaksana" },
      { detail: "Sambutan Kepala Bidang KeWirus" },
      { detail: "Sambutan Kementerian (Opsional)" },
      { detail: "Sambutan Rektor / WR IV" },
      { detail: "Sambutan Rektor" },
    ],
  },
  { id: "d1-5", time: "09.20 - 10.00", duration: "40'", title: "Ceremonial", detail: "Ceremonial simbolis pembukaan acara GROWPATH", accent: "gold" },
  {
    id: "d1-6",
    time: "10.00 - 10.20",
    duration: "20'",
    title: "Performance Open Talent",
    accent: "blue",
    subItems: [
      { time: "10.00 - 10.05", duration: "5'", detail: "Internal UTY" },
      { time: "10.05 - 10.15", duration: "10'", detail: "Internal UTY" },
      { time: "10.15 - 10.20", duration: "5'", detail: "Internal UTY" },
    ],
  },
  {
    id: "d1-7",
    time: "10.20 - 11.30",
    duration: "70'",
    title: "Workshop \"KAINFRAME: Redefining Batik, Restyling Tradition\"",
    accent: "maroon",
    subItems: [
      { time: "10.20 - 10.25", duration: "5'", detail: "Opening dan pengenalan workshop" },
      { time: "10.25 - 10.35", duration: "10'", detail: "Pengenalan batik dan tren fashion kekinian" },
      { time: "10.35 - 10.50", duration: "15'", detail: "Demonstrasi teknik berkain batik" },
      { time: "10.50 - 11.15", duration: "25'", detail: "Praktik styling dan mix & match oleh peserta" },
      { time: "11.15 - 11.25", duration: "10'", detail: "Mini showcase dan dokumentasi" },
      { time: "11.25 - 11.30", duration: "5'", detail: "Closing dan penutupan" },
    ],
  },
  { id: "d1-8", time: "11.30 - 11.40", duration: "10'", title: "Break Adzan", detail: "Istirahat adzan", accent: "neutral" },
  { id: "d1-9", time: "11.40 - 11.50", duration: "10'", title: "Sharing Session", detail: "Pemaparan PIMNAS", accent: "blue" },
  {
    id: "d1-10",
    time: "11.50 - 12.20",
    duration: "30'",
    title: "Performance Talent",
    accent: "blue",
    subItems: [
      { time: "11.50 - 12.00", duration: "10'", detail: "Penampilan Talent" },
      { time: "12.00 - 12.15", duration: "15'", detail: "Penampilan Talent" },
      { time: "12.15 - 12.18", duration: "3'", detail: "Penampilan Talent" },
      { time: "12.18 - 12.20", duration: "2'", detail: "Penampilan Talent" },
    ],
  },
  { id: "d1-11", time: "12.20 - 12.40", duration: "20'", title: "Kunjungan Stand", detail: "Eksplorasi booth tenant", accent: "gold" },
  { id: "d1-12", time: "12.40 - 12.55", duration: "15'", title: "Perkenalan IBISTEK", detail: "Pemaparan program IBISTEK", accent: "blue" },
  {
    id: "d1-13",
    time: "12.55 - 13.10",
    duration: "15'",
    title: "PITCHING #1 BMC",
    accent: "maroon",
    subItems: [
      { time: "12.55 - 13.03", duration: "8'", detail: "Presentasi" },
      { time: "13.03 - 13.10", duration: "7'", detail: "Penilaian & Pertanyaan" },
    ],
  },
  {
    id: "d1-14",
    time: "13.10 - 13.25",
    duration: "15'",
    title: "PITCHING #2 BMC",
    accent: "maroon",
    subItems: [
      { time: "13.10 - 13.18", duration: "8'", detail: "Presentasi" },
      { time: "13.18 - 13.25", duration: "7'", detail: "Penilaian & Pertanyaan" },
    ],
  },
  {
    id: "d1-15",
    time: "13.25 - 13.40",
    duration: "15'",
    title: "PITCHING #3 BMC",
    accent: "maroon",
    subItems: [
      { time: "13.25 - 13.33", duration: "8'", detail: "Presentasi" },
      { time: "13.33 - 13.40", duration: "7'", detail: "Penilaian & Pertanyaan" },
    ],
  },
  {
    id: "d1-16",
    time: "13.40 - 13.55",
    duration: "15'",
    title: "PITCHING #4 BMC",
    accent: "maroon",
    subItems: [
      { time: "13.40 - 13.48", duration: "8'", detail: "Presentasi" },
      { time: "13.48 - 13.55", duration: "7'", detail: "Penilaian & Pertanyaan" },
    ],
  },
  {
    id: "d1-17",
    time: "13.55 - 14.10",
    duration: "15'",
    title: "PITCHING #5 BMC",
    accent: "maroon",
    subItems: [
      { time: "13.55 - 14.03", duration: "8'", detail: "Presentasi" },
      { time: "14.03 - 14.10", duration: "7'", detail: "Penilaian & Pertanyaan" },
    ],
  },
  {
    id: "d1-18",
    time: "14.10 - 14.35",
    duration: "25'",
    title: "UKM Show",
    accent: "blue",
    subItems: [
      { time: "14.10 - 14.25", duration: "15'", detail: "UKM UTY" },
      { time: "14.25 - 14.35", duration: "10'", detail: "UKM UTY" },
    ],
  },
  { id: "d1-19", time: "14.35 - 15.05", duration: "30'", title: "Kunjungan Stand", detail: "Kunjungan booth tenant", accent: "gold" },
  { id: "d1-20", time: "15.05 - 15.15", duration: "10'", title: "Penutupan", detail: "Penutupan rangkaian Day 1", accent: "neutral" },
];

const DAY_2_RUNDOWN: RundownItem[] = [
  { id: "d2-1", time: "07.30 - 08.30", duration: "60'", title: "Login Peserta", detail: "Login peserta tenant", accent: "neutral" },
  { id: "d2-2", time: "08.30 - 08.40", duration: "10'", title: "Opening Acara", detail: "Opening acara MC", accent: "neutral" },
  { id: "d2-3", time: "08.40 - 08.50", duration: "10'", title: "Open Performance", detail: "Vocal Solo (Internal UTY)", accent: "blue" },
  { id: "d2-4", time: "08.50 - 09.00", duration: "10'", title: "UKM Show CS", detail: "UKM Show Divisi Modeling", accent: "blue" },
  {
    id: "d2-5",
    time: "09.00 - 09.30",
    duration: "30'",
    title: "Open Talent",
    accent: "blue",
    subItems: [
      { time: "09.00 - 09.10", duration: "10'", detail: "Internal UTY" },
      { time: "09.10 - 09.30", duration: "20'", detail: "Internal UTY" },
    ],
  },
  {
    id: "d2-6",
    time: "09.30 - 10.10",
    duration: "40'",
    title: "Talk Show : HIPMI",
    accent: "maroon",
    subItems: [
      { time: "09.30 - 10.00", duration: "30'", detail: "Talk Show" },
      { time: "10.00 - 10.10", duration: "10'", detail: "QnA" },
    ],
  },
  { id: "d2-7", time: "10.10 - 10.25", duration: "15'", title: "Games", detail: "Sesi Games All About Talkshow HIPMI", accent: "gold" },
  { id: "d2-8", time: "10.25 - 10.45", duration: "20'", title: "Open Talent", detail: "Eksternal UTY", accent: "blue" },
  { id: "d2-9", time: "10.45 - 11.05", duration: "20'", title: "Games", detail: "Games \"Blind Price Challenge\"", accent: "gold" },
  { id: "d2-10", time: "11.05 - 11.15", duration: "10'", title: "Open Talent", detail: "Eksternal UTY", accent: "blue" },
  { id: "d2-11", time: "11.15 - 11.35", duration: "20'", title: "Open Performance : Band Akustik (CS)", detail: "Internal UTY UKM Campoer Seni", accent: "blue" },
  { id: "d2-12", time: "11.35 - 12.35", duration: "60'", title: "BREAK", detail: "Break Adzan", accent: "neutral" },
  {
    id: "d2-13",
    time: "12.35 - 13.15",
    duration: "40'",
    title: "Open Talent",
    accent: "blue",
    subItems: [
      { time: "12.35 - 12.45", duration: "10'", detail: "Eksternal UTY" },
      { time: "12.45 - 12.55", duration: "10'", detail: "Eksternal UTY" },
      { time: "12.55 - 13.05", duration: "10'", detail: "Eksternal UTY" },
      { time: "13.05 - 13.15", duration: "10'", detail: "Eksternal UTY" },
    ],
  },
  { id: "d2-14", time: "13.15 - 13.45", duration: "30'", title: "Kunjungan Stand", detail: "Kunjungan Stand", accent: "gold" },
  { id: "d2-15", time: "13.45 - 14.00", duration: "15'", title: "Open Performance : Band Akustik CS", detail: "Internal UTY UKM Campoer Seni", accent: "blue" },
  { id: "d2-16", time: "14.00 - 14.30", duration: "30'", title: "Story Hunter + Awards", detail: "Sesi Story Hunter & Awards", accent: "maroon" },
  { id: "d2-17", time: "14.30 - 14.50", duration: "20'", title: "Pengumuman Pemenang Lomba", detail: "Pengumuman pemenang lomba Pitching, Poster, Best Tenant", accent: "gold" },
  { id: "d2-18", time: "14.50 - 15.00", duration: "10'", title: "Penutupan", detail: "Penutupan seluruh rangkaian acara", accent: "neutral" },
];

function getRundownItems(day: 1 | 2) {
  const source = day === 1 ? DAY_1_RUNDOWN : DAY_2_RUNDOWN;
  if (day === 2) return source;

  const grouped: RundownItem[] = [];

  for (let index = 0; index < source.length; index += 1) {
    const item = source[index];
    if (!/^PITCHING #\d+ BMC$/.test(item.title)) {
      grouped.push(item);
      continue;
    }

    const firstIndex = index;
    while (index + 1 < source.length && /^PITCHING #\d+ BMC$/.test(source[index + 1].title)) {
      index += 1;
    }

    const sessions = source.slice(firstIndex, index + 1);
    const startTime = sessions[0].time.split(" - ")[0];
    const endTime = sessions[sessions.length - 1].time.split(" - ")[1];

    grouped.push({
      id: "d1-pitching-bmc",
      time: `${startTime} - ${endTime}`,
      title: "PITCHING BMC",
      accent: "maroon",
      subItems: sessions.flatMap((session) =>
        session.subItems?.map((subItem) => ({
          ...subItem,
          detail: `${session.title.replace(" BMC", "")}: ${subItem.detail}`,
        })) ?? [],
      ),
    });
  }

  return grouped;
}

function getScheduleRange(items: RundownItem[]) {
  const start = items[0]?.time.split(" - ")[0];
  const end = items[items.length - 1]?.time.split(" - ")[1];
  return start && end ? `${start}–${end} WIB` : "";
}

const ACCENT_STYLES: Record<NonNullable<RundownItem["accent"]>, { dot: string; badge: string }> = {
  maroon: { dot: "bg-[#8d493a] ring-[#8d493a]/20", badge: "bg-[#8d493a]/10 text-[#8d493a]" },
  blue: { dot: "bg-[#2b4869] ring-[#2b4869]/20", badge: "bg-[#2b4869]/10 text-[#2b4869]" },
  gold: { dot: "bg-[#d98a1c] ring-[#d98a1c]/20", badge: "bg-[#e0b83e]/25 text-[#7a5410]" },
  neutral: { dot: "bg-[#8a8580] ring-[#8a8580]/20", badge: "bg-[#f5ede0] text-[#6f5630]" },
};

export function RundownTimeline() {
  const [activeDay, setActiveDay] = useState<1 | 2>(1);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "d1-7": true,
    "d2-6": true,
  });

  const items = getRundownItems(activeDay);
  const dayOptions = [
    { day: 1 as const, source: DAY_1_RUNDOWN },
    { day: 2 as const, source: DAY_2_RUNDOWN },
  ];

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-7 sm:space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {dayOptions.map(({ day, source }) => {
          const isActive = activeDay === day;

          return (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              aria-pressed={isActive}
              className={`flex min-h-[76px] cursor-pointer flex-col items-start justify-center rounded-2xl border px-3 py-3 text-left transition-colors sm:min-h-[88px] sm:px-5 ${
                isActive
                  ? "border-[#2b4869] bg-[#2b4869] text-white shadow-md"
                  : "border-[#eadbbd] bg-[#fffaf0] text-[#2b4869] hover:border-[#d4ad54] hover:bg-[#fff7e7]"
              } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d98a1c]`}
            >
              <span className="text-base font-bold sm:text-lg">Hari {day}</span>
              <span className={`mt-1 block text-[11px] tabular-nums sm:inline sm:text-sm ${isActive ? "text-white/85" : "text-[#625b54]"}`}>
                {getScheduleRange(source)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative space-y-3 pl-6 before:absolute before:bottom-4 before:left-[9px] before:top-4 before:w-0.5 before:bg-[#eadbbd] sm:space-y-4 sm:pl-8 sm:before:left-[11px] md:space-y-5 md:pl-0 md:before:left-[7.625rem]">
        {items.map((item) => {
          const style = ACCENT_STYLES[item.accent ?? "neutral"];
          const hasSub = Boolean(item.subItems && item.subItems.length > 0);
          const isExpanded = Boolean(expandedIds[item.id]);

          return (
            <div
              key={item.id}
              className="relative md:grid md:grid-cols-[6rem_1.25rem_minmax(0,1fr)] md:items-start md:gap-x-4"
            >
              <div className="hidden flex-col items-end pt-4 text-right md:flex">
                <time className="text-xs font-bold tabular-nums text-[#2b4869] lg:text-sm">
                  {item.time}
                </time>
              </div>

              <span
                aria-hidden="true"
                className={`absolute -left-6 top-5 h-3.5 w-3.5 rounded-full ring-4 ${style.dot} sm:-left-8 sm:h-4 sm:w-4 md:relative md:left-auto md:top-0 md:col-start-2 md:row-start-1 md:mt-4 md:justify-self-center`}
              />

              <article
                className={`min-w-0 rounded-2xl border p-4 transition-colors sm:p-5 md:col-start-3 md:row-start-1 md:p-6 ${
                  hasSub
                    ? "border-[#d4ad54]/70 bg-white shadow-sm"
                    : "border-[#eadbbd] bg-[#fffdfa] hover:border-[#d4ad54]"
                }`}
              >
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
                  <div className="w-full min-w-0 sm:flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2 md:hidden">
                      <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${style.badge}`}>
                        {item.time} WIB
                      </span>
                    </div>
                    <h3 className="text-base font-bold leading-snug text-[#2b4869] sm:text-lg">
                      {item.title}
                    </h3>
                    {item.detail && (
                      <p className="mt-1 text-xs leading-relaxed text-[#625b54] sm:text-sm">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  {hasSub && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`rundown-details-${item.id}`}
                      className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#f5ede0] px-3 text-xs font-bold text-[#8d493a] transition hover:bg-[#ebdcc4] active:bg-[#e9dcc3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d98a1c] sm:self-start sm:text-sm"
                    >
                      {isExpanded ? "Sembunyikan rincian" : `Lihat ${item.subItems!.length} rincian`}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      >
                        <path fillRule="evenodd" d="M5.22 7.22a.75.75 0 0 1 1.06 0L10 10.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                      </svg>
                    </button>
                  )}
                </div>

                {hasSub && (
                  <div
                    id={`rundown-details-${item.id}`}
                    hidden={!isExpanded}
                    className="mt-4 space-y-2 border-t border-[#f0e3ce] pt-4"
                  >
                    {item.subItems!.map((sub, idx) => (
                      <div
                        key={idx}
                        className="flex min-w-0 flex-col items-start gap-1.5 rounded-xl bg-[#fff7ea] px-3 py-2.5 text-xs text-[#4a433c] sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:px-4"
                      >
                        <span className="min-w-0 break-words font-medium">{sub.detail}</span>
                        {sub.time && (
                          <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-[#8d493a]">
                            {sub.time}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
