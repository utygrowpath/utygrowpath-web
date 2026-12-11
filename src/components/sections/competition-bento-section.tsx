"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export interface CompetitionItem {
  id: string;
  title: string;
  description: string;
  category: "Eksternal" | "Internal";
  motif: string;
  mark: "band" | "vocal" | "pitching" | "tenant" | "poster";
  registrationUrl: string;
}

interface CompetitionBentoSectionProps {
  items: CompetitionItem[];
}

export function CompetitionBentoSection({ items }: CompetitionBentoSectionProps) {
  const pitchingInfoDialog = useRef<HTMLDialogElement>(null);
  const tenantInfoDialog = useRef<HTMLDialogElement>(null);
  const posterInfoDialog = useRef<HTMLDialogElement>(null);
  const [selectedPitchingStage, setSelectedPitchingStage] = useState(0);
  const [selectedPosterStage, setSelectedPosterStage] = useState(0);
  const [openInfoDialog, setOpenInfoDialog] = useState(false);
  const pitching = items.find((i) => i.id === "pitching")!;
  const tenant = items.find((i) => i.id === "tenant")!;
  const poster = items.find((i) => i.id === "poster")!;

  useEffect(() => {
    if (!openInfoDialog) return;

    const scrollY = window.scrollY;
    const { body, documentElement } = document;
    const previousStyles = {
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      htmlOverflow: documentElement.style.overflow,
      htmlScrollBehavior: documentElement.style.scrollBehavior,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    documentElement.style.overflow = "hidden";

    return () => {
      body.style.position = previousStyles.bodyPosition;
      body.style.top = previousStyles.bodyTop;
      body.style.left = previousStyles.bodyLeft;
      body.style.right = previousStyles.bodyRight;
      body.style.width = previousStyles.bodyWidth;
      documentElement.style.overflow = previousStyles.htmlOverflow;
      documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      documentElement.style.scrollBehavior = previousStyles.htmlScrollBehavior;
    };
  }, [openInfoDialog]);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Bento Layout Grid (Internal Only) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {/* Card 1: Pitching */}
        <article data-reveal-item="up" className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-3xl border border-[#d4ad54]/30 bg-gradient-to-br from-[#8d493a] to-[#6e3529] p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-7">
          <Image
            src={pitching.motif}
            width={180}
            height={180}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-6 w-36 opacity-20 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-30"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                Internal
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm">
                <PitchingIcon />
              </div>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
              {pitching.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
              {pitching.description}
            </p>
          </div>
          <div className="relative z-10 mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => {
                pitchingInfoDialog.current?.showModal();
                setOpenInfoDialog(true);
              }}
              className="inline-flex min-h-11 min-w-20 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-[#8d493a] transition-colors hover:bg-[#fff2df] active:bg-[#f8e9c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f8e9c9]"
            >
              Info
            </button>
          </div>
        </article>

        {/* Card 4: Best Tenant - Hero Internal (span 4 cols on lg) */}
        <article data-reveal-item="up" className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-3xl border border-[#2b527d]/30 bg-gradient-to-br from-[#2b527d] to-[#1e3c5d] p-6 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
          <Image
            src={tenant.motif}
            width={180}
            height={180}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-6 w-32 opacity-20 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-30"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold text-white">
                Internal 
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white">
                <StoreIcon />
              </div>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
              {tenant.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              {tenant.description}
            </p>
          </div>
          <div className="relative z-10 mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => {
                tenantInfoDialog.current?.showModal();
                setOpenInfoDialog(true);
              }}
              className="inline-flex min-h-11 min-w-20 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-[#2b527d] transition-colors hover:bg-[#e8eff7] active:bg-[#d6e2f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Info
            </button>
          </div>
        </article>

        {/* Card 5: Poster (span 4 cols on lg) */}
        <article data-reveal-item="up" className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-3xl bg-[#fffdf8] p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#2b527d]/40 hover:shadow-xl sm:p-7">
          <Image
            src={poster.motif}
            width={180}
            height={180}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-6 w-32 opacity-15 transition-transform duration-500 group-hover:scale-110"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-[#2b527d]/10 px-2.5 py-1 text-[11px] font-semibold text-[#2b527d]">
                Internal 
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2b527d]/10 text-[#2b527d]">
                <PosterIcon />
              </div>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-[#30302f]">
              {poster.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#625b54] sm:text-sm">
              {poster.description}
            </p>
          </div>
          <div className="relative z-10 mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => {
                posterInfoDialog.current?.showModal();
                setOpenInfoDialog(true);
              }}
              className="inline-flex min-h-11 min-w-20 items-center justify-center rounded-xl bg-[#30302f] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#544d47] active:bg-[#242423] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d98a1c]"
            >
              Info
            </button>
          </div>
        </article>
      </div>

      <dialog
        ref={pitchingInfoDialog}
        onClose={() => setOpenInfoDialog(false)}
        aria-labelledby="pitching-info-title"
        aria-describedby="pitching-info-summary"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[min(88dvh,52rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-[#eadbbd] bg-[#fff9f0] p-0 text-[#30302f] shadow-2xl backdrop:bg-[#1a1714]/65"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#eadbbd] px-5 py-5 sm:px-7">
          <div>
            <p className="text-sm font-semibold text-[#8d493a]">Lomba internal</p>
            <h2 id="pitching-info-title" className="mt-1 text-2xl font-bold tracking-tight text-[#30302f]">
              Video Pitching
            </h2>
            <p id="pitching-info-summary" className="mt-2 text-sm leading-6 text-[#544d47]">
              Penilaian berlangsung dalam tiga tahap, dari seleksi video hingga presentasi.
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Tutup informasi pitching"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#eadbbd] bg-[#fffdf8] text-xl text-[#30302f] transition-colors hover:bg-[#f8e9c9] active:bg-[#eadbbd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8d493a]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </div>

        <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-[#30302f]">Alur penilaian</h3>
            </div>
            <div className="grid grid-cols-3 gap-2" aria-label="Pilih tahap penilaian pitching">
              {pitchingStages.map((stage, index) => {
                const isSelected = selectedPitchingStage === index;
                return (
                  <button
                    key={stage.title}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPitchingStage(index)}
                    className={`flex min-h-[68px] flex-col justify-center rounded-xl border px-3 py-2 text-left leading-4 transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8d493a] ${
                      isSelected
                        ? "border-[#8d493a] bg-[#8d493a] text-white shadow-md"
                        : "border-[#eadbbd] bg-[#fffdf8] text-[#544d47] hover:border-[#8d493a]/60 hover:bg-[#fff2df]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{stage.title}</span>
                    <span className={`mt-0.5 block text-[11px] ${isSelected ? "text-white/85" : "text-[#625b54]"}`}>
                      {stage.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <PitchingStage stage={pitchingStages[selectedPitchingStage]} />

          <div className="grid gap-3 rounded-xl border border-[#eadbbd] bg-[#fffdf8] p-4 sm:grid-cols-2 sm:p-5">
            <div>
              <h3 className="text-sm font-semibold text-[#8d493a]">Waktu pelaksanaan</h3>
              <p className="mt-1 text-sm leading-6 text-[#30302f]">7–30 Desember 2026</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#8d493a]">Durasi presentasi</h3>
              <p className="mt-1 text-sm leading-6 text-[#30302f]">3–5 menit</p>
            </div>
          </div>
        </div>
      </dialog>

      <dialog
        ref={tenantInfoDialog}
        onClose={() => setOpenInfoDialog(false)}
        aria-labelledby="tenant-info-title"
        aria-describedby="tenant-info-summary"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[min(88dvh,52rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-[#2b527d]/30 bg-[#fff9f0] p-0 text-[#30302f] shadow-2xl backdrop:bg-[#1a1714]/65"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2b527d]/20 bg-[#2b527d] px-5 py-5 text-white sm:px-7">
          <div>
            <p className="text-sm font-semibold text-white/85">Lomba internal</p>
            <h2 id="tenant-info-title" className="mt-1 text-2xl font-bold tracking-tight">
              Best Tenant
            </h2>
            <p id="tenant-info-summary" className="mt-2 text-sm leading-6 text-white/90">
              Penilaian mencakup kreativitas, kebersihan, dan daya tarik.
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Tutup informasi Best Tenant"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/40 bg-white/10 text-xl text-white transition-colors hover:bg-white/20 active:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </div>

        <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          <section aria-labelledby="tenant-criteria-heading" className="overflow-hidden rounded-2xl border border-[#eadbbd] bg-[#fffdf8]">
            <div className="bg-[#e8eff7] px-4 py-4 sm:px-5">
              <p className="text-xs font-semibold text-[#2b527d]">Best Tenant</p>
              <h3 id="tenant-criteria-heading" className="mt-1 text-lg font-bold leading-snug text-[#2b4869]">
                Indikator penilaian
              </h3>
            </div>
            <ul className="space-y-4 p-4 sm:p-5">
              {bestTenantCriteria.map(([criterion, score]) => (
                <li key={criterion} className="flex items-center justify-between gap-4">
                  <span className="text-sm leading-5 text-[#30302f]">{criterion}</span>
                  <span className="flex w-[76px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#2b527d]/10 px-2 py-1 text-center text-xs font-bold text-[#2b527d]">
                    {score} poin
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="rounded-2xl border border-[#2b527d]/20 bg-[#e8eff7] p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-[#2b527d]">Waktu pelaksanaan</h3>
            <p className="mt-1 text-lg font-bold leading-6 text-[#30302f]">7–8 Januari 2027</p>
          </div>
        </div>
      </dialog>

      <dialog
        ref={posterInfoDialog}
        onClose={() => setOpenInfoDialog(false)}
        aria-labelledby="poster-info-title"
        aria-describedby="poster-info-summary"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[min(88dvh,52rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-[#eadbbd] bg-[#fff9f0] p-0 text-[#30302f] shadow-2xl backdrop:bg-[#1a1714]/65"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#eadbbd] bg-[#fff9f0] px-5 py-5 sm:px-7">
          <div>
            <p className="text-sm font-semibold text-[#8d493a]">Lomba internal</p>
            <h2 id="poster-info-title" className="mt-1 text-2xl font-bold tracking-tight text-[#30302f]">
              Poster
            </h2>
            <p id="poster-info-summary" className="mt-2 text-sm leading-6 text-[#544d47]">
              Penilaian berlangsung dalam dua tahap sampai ke penentuan juara.
            </p>
          </div>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Tutup informasi lomba poster"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#eadbbd] bg-[#fffdf8] text-xl text-[#30302f] transition-colors hover:bg-[#f8e9c9] active:bg-[#eadbbd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8d493a]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </div>

        <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-[#30302f]">Alur penilaian</h3>
            </div>
            <div className="grid grid-cols-2 gap-2" aria-label="Pilih tahap penilaian poster">
              {posterStages.map((stage, index) => {
                const isSelected = selectedPosterStage === index;
                return (
                  <button
                    key={stage.title}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPosterStage(index)}
              className={`flex min-h-[68px] flex-col justify-center rounded-xl border px-3 py-2 text-left leading-4 transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8d493a] ${
                isSelected
                  ? "border-[#8d493a] bg-[#8d493a] text-white shadow-md"
                  : "border-[#eadbbd] bg-[#fffdf8] text-[#544d47] hover:border-[#8d493a]/60 hover:bg-[#fff2df]"
                    }`}
                  >
                    <span className="block text-xs font-bold">{stage.title}</span>
                    <span className={`mt-0.5 block text-[11px] ${isSelected ? "text-white/85" : "text-[#625b54]"}`}>
                      {stage.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <PosterStage stage={posterStages[selectedPosterStage]} />

          <div className="rounded-2xl border border-[#eadbbd] bg-[#fffdf8] p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-[#8d493a]">Waktu pelaksanaan</h3>
            <p className="mt-1 text-lg font-bold leading-6 text-[#30302f]">7–30 Desember 2026</p>
          </div>
        </div>
      </dialog>
    </div>
  );
}

const pitchingStages = [
  {
    title: "Tahap 1",
    shortLabel: "Top 50",
    subtitle: "Seleksi menuju 50 peserta",
    criteria: [
      ["Kesesuaian durasi", 25],
      ["Kelengkapan komponen video", 25],
      ["Kualitas teknik dasar, audio dan visual", 50],
    ],
  },
  {
    title: "Tahap 2",
    shortLabel: "Top 5",
    subtitle: "Seleksi menuju 5 peserta",
    criteria: [
      ["Business Model Canvas", 30],
      ["Company Profile", 30],
      ["Kejelasan narasi dan penyampaian informasi", 40],
    ],
  },
  {
    title: "Tahap 3",
    shortLabel: "Presentasi",
    subtitle: "Hari pelaksanaan presentasi",
    criteria: [
      ["Cara berbicara", 25],
      ["Postur dan bahasa tubuh", 25],
      ["Tata bahasa dan penyampaian ide", 25],
      ["Kemampuan meyakinkan investor", 25],
    ],
  },
] satisfies {
  title: string;
  shortLabel: string;
  subtitle: string;
  criteria: [string, number][];
}[];

const bestTenantCriteria: [string, number][] = [
  ["Kreativitas", 35],
  ["Kebersihan", 30],
  ["Daya tarik pengunjung", 35],
];

const posterStages = [
  {
    title: "Tahap 1",
    shortLabel: "Menuju top 20",
    subtitle: "Seleksi menuju 20 karya",
    criteria: [
      ["Kesesuaian dengan tema Vistara Navakarya", 35],
      ["Kualitas desain", 35],
      ["Kerapian dan kelengkapan komponen", 30],
    ],
  },
  {
    title: "Tahap 2",
    shortLabel: "Menuju top 3",
    subtitle: "Seleksi menuju 3 karya terbaik",
    criteria: [
      ["Makna dan pesan yang disampaikan", 35],
      ["Kejelasan penulisan serta desain", 25],
      ["Gaya visual", 15],
      ["Kualitas desain", 25],
    ],
  },
] satisfies {
  title: string;
  shortLabel: string;
  subtitle: string;
  criteria: [string, number][];
}[];

function PosterStage({ stage }: { stage: (typeof posterStages)[number] }) {
  return (
    <section
      key={stage.title}
      aria-label={`${stage.title}: ${stage.subtitle}`}
      aria-live="polite"
      className="overflow-hidden rounded-2xl border border-[#eadbbd] bg-[#fffdf8]"
    >
      <div className="bg-[#f8e9c9] px-4 py-4 sm:px-5">
        <p className="text-xs font-semibold text-[#8d493a]">{stage.title}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug text-[#2b4869]">{stage.subtitle}</h3>
      </div>
      <ul className="space-y-4 p-4 sm:p-5">
        {stage.criteria.map(([criterion, score]) => (
          <li key={criterion} className="flex items-center justify-between gap-4">
            <span className="text-sm leading-5 text-[#30302f]">{criterion}</span>
            <span className="flex w-[76px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#8d493a]/10 px-2 py-1 text-center text-xs font-bold text-[#8d493a]">
              {score} poin
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PitchingStage({ stage }: { stage: (typeof pitchingStages)[number] }) {
  return (
    <section
      key={stage.title}
      aria-label={`${stage.title}: ${stage.subtitle}`}
      aria-live="polite"
      className="overflow-hidden rounded-2xl border border-[#eadbbd] bg-[#fffdf8]"
    >
      <div className="bg-[#f8e9c9] px-4 py-4 sm:px-5">
        <p className="text-xs font-semibold text-[#8d493a]">{stage.title}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug text-[#2b4869]">{stage.subtitle}</h3>
      </div>
      <ul className="space-y-4 p-4 sm:p-5">
        {stage.criteria.map(([criterion, score]) => (
          <li key={criterion} className="flex items-center justify-between gap-4">
            <span className="text-sm leading-5 text-[#30302f]">{criterion}</span>
            <span className="flex w-[76px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#8d493a]/10 px-2 py-1 text-center text-xs font-bold text-[#8d493a]">{score} poin</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PitchingIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
      <path d="M2 7h20" />
    </svg>
  );
}

function PosterIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}
