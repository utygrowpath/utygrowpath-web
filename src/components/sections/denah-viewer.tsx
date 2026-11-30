"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { SmoothImage } from "@/components/ui/smooth-image";

const LEGEND = [
  { label: "Booth tenant", color: "bg-[#8c65b2]" },
  { label: "Gate", color: "bg-[#5793cf]" },
  { label: "Zona Audience", color: "bg-[#f4cd4b]" },
  { label: "Stage", color: "bg-[#e23b43]" },
  { label: "Back Stage", color: "bg-[#fffaf2] border border-[#625b54]" },
  { label: "Workshop", color: "bg-[#ed8a35]" },
  { label: "Photo box", color: "bg-[#83ad63]" },
  { label: "Sound man", color: "bg-[#d84b8b]" },
  { label: "Sponsor", color: "bg-[#5793cf]" },
  { label: "Internal", color: "bg-[#f4cd4b]" },
  { label: "Regist", color: "bg-[#9dbb54]" },
  { label: "Photo booth", color: "bg-[#30302f]" },
];

export function DenahViewer() {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isZoomOpen && !dialog.open) dialog.showModal();
    if (!isZoomOpen && dialog.open) dialog.close();
  }, [isZoomOpen]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <section aria-labelledby="denah-heading" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="denah-heading" className="text-xl font-bold tracking-tight text-[#2b4869] sm:text-2xl">
              Denah lokasi
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#544d47]">
              Informasi vanue UTY Growpath Expo Season 4
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#2b4869] px-4 py-2 text-sm font-semibold text-[#2b4869] transition-colors hover:bg-[#f5f0e8] active:bg-[#eee2d0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d98a1c]"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path d="M3 3.75A.75.75 0 0 1 3.75 3h4a.75.75 0 0 1 0 1.5H5.56l3.22 3.22a.75.75 0 0 1-1.06 1.06L4.5 5.56v2.19a.75.75 0 0 1-1.5 0v-4Zm14 12.5a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1 0-1.5h2.19l-3.22-3.22a.75.75 0 1 1 1.06-1.06l3.22 3.22v-2.19a.75.75 0 0 1 1.5 0v4Z" />
            </svg>
            Perbesar denah
          </button>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-[#eadbbd] bg-[#fff9f0] p-2 sm:p-3">
          <SmoothImage
            src="/images/2026/season4/map/denah.jpeg"
            alt="Denah UTY Growpath Expo dengan booth bernomor, gate, Zona Audience, stage, backstage, workshop, dan fasilitas acara lainnya"
            width={1600}
            height={900}
            sizes="(max-width: 768px) 100vw, 900px"
            shellClassName="block w-full rounded-lg bg-[#f5ede0]"
            className="h-auto w-full rounded-lg"
          />
        </figure>
      </section>

      <section aria-labelledby="legend-heading" className="border-t border-[#eadbbd] pt-5 sm:pt-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 id="legend-heading" className="text-lg font-bold text-[#2b4869] sm:text-xl">
            Keterangan denah
          </h2>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 sm:gap-x-6">
          {LEGEND.map(({ label, color }) => (
            <li key={label} className="flex min-h-8 min-w-0 items-center gap-2.5 text-sm text-[#30302f]">
              <span aria-hidden="true" className={`h-4 w-4 shrink-0 rounded-sm ${color}`} />
              <span className="min-w-0 leading-snug">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col gap-3 rounded-2xl bg-[#f8f1e4] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="max-w-xl text-sm leading-relaxed text-[#30302f]">
          Untuk melihat peta venue interaktif dan mencari lokasi booth, buka eksplorasi venue.
        </p>
        <Link
          href="/eksplor-venue"
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#8d493a] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#733a2e] active:bg-[#632f25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b4869]"
        >
          Buka eksplorasi venue
        </Link>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Denah UTY Growpath Expo diperbesar"
        onCancel={() => setIsZoomOpen(false)}
        onClose={() => setIsZoomOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-[#202522]/95 p-0 text-white backdrop:bg-black/80"
      >
        <div className="flex h-full flex-col p-3 sm:p-6">
          <div className="flex shrink-0 items-center justify-between gap-4">
            <p className="text-sm font-semibold text-white">Denah UTY Growpath Expo</p>
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white/10 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 active:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4cd4b]"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path d="M4.22 4.22a.75.75 0 0 1 1.06 0L10 8.94l4.72-4.72a.75.75 0 1 1 1.06 1.06L11.06 10l4.72 4.72a.75.75 0 1 1-1.06 1.06L10 11.06l-4.72 4.72a.75.75 0 0 1-1.06-1.06L8.94 10 4.22 5.28a.75.75 0 0 1 0-1.06Z" />
              </svg>
              Tutup
            </button>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center py-3">
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
              <SmoothImage
                src="/images/2026/season4/map/denah.jpeg"
                alt="Denah UTY Growpath Expo diperbesar"
                fill
                sizes="100vw"
                shellClassName="block h-full w-full rounded-lg bg-[#f5ede0]"
                className="object-contain"
              />
            </div>
          </figure>
        </div>
      </dialog>
    </div>
  );
}
