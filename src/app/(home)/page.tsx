import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";

import { Container } from "@/components/layout/container";
import { ParticipantStats } from "@/components/sections/participant-stats";
import { KilasBalikSection } from "@/components/sections/kilas-balik-section";
import { SectionAnimationsGsap } from "@/components/sections/section-animations-gsap";
import { CompetitionBentoSection, type CompetitionItem } from "@/components/sections/competition-bento-section";
import { OpenTalentSection } from "@/components/sections/open-talent-section";
import { EventCardsCarousel } from "@/components/sections/event-cards-carousel";
import { SmoothImage } from "@/components/ui/smooth-image";
import { YouTubeClickToLoad } from "@/components/ui/youtube-click-to-load";
import { siteConfig } from "@/config/site";
import { createPageSeoMetadata } from "@/lib/seo-metadata";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const season4 = "/images/2026/season4";
const youtubeVideoId = "aiJf-bpl8HY";

export const metadata: Metadata = {
  title: {
    absolute: "UTY Growpath Expo Season 4 | Pameran & Kewirausahaan Mahasiswa UTY",
  },
  description:
    "UTY Growpath Expo Season 4 (Vistara Navakarya): pameran tenant, open talent, workshop, kompetisi bisnis, dan kolaborasi kreatif mahasiswa Universitas Teknologi Yogyakarta.",
  ...createPageSeoMetadata({
    path: "/",
    title: "UTY Growpath Expo Season 4 | Pameran & Kewirausahaan Mahasiswa UTY",
    description:
      "UTY Growpath Expo Season 4 (Vistara Navakarya): pameran tenant, open talent, workshop, kompetisi bisnis, dan kolaborasi kreatif mahasiswa Universitas Teknologi Yogyakarta.",
  }),
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": `${siteConfig.url.replace(/\/$/, "")}/#event`,
  name: "UTY Growpath Expo Season 4 – Vistara Navakarya",
  description:
    "Ajang pameran kewirausahaan, kompetisi bisnis, open talent, workshop, dan kolaborasi kreatif mahasiswa Universitas Teknologi Yogyakarta.",
  url: siteConfig.url,
  startDate: "2027-01-07",
  endDate: "2027-01-08",
  image: [
    `${siteConfig.url.replace(/\/$/, "")}/images/2026/season4/logo/gowpaths4.png`,
  ],
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Kampus 1 Universitas Teknologi Yogyakarta",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jl. Siliwangi Jl. Jombor Lor, Mlati Krajan, Sendangadi, Kec. Mlati",
      addressLocality: "Sleman",
      addressRegion: "DI Yogyakarta",
      postalCode: "55284",
      addressCountry: "ID",
    },
  },
  organizer: {
    "@id": `${siteConfig.url.replace(/\/$/, "")}/#organization`,
  },
};

const eventCards = [
  {
    title: "Gelar Produk",
    description: "Setap tenant menghadirkan produk-produk unggulan untuk ditampilkan kepada pengunjung.",
    image: `${season4}/dokumentasi/docum3.webp`,
    alt: "Tenant berinteraksi dengan pengunjung",
  },
  {
    title: "Kompetisi",
    description: "Ruang bagi peserta untuk menunjukkan kemampuna, gagasan dan karya terbaiknya.",
    image: `${season4}/dokumentasi/documen7.webp`,
    alt: "Karya peserta dalam kegiatan Growpath",
  },
  {
    title: "Pemantauan Karya",
    description: "Dosen-dosen akan berkunjung ke setiap tenant dan melihat karya atau produk yang dihasilkan.",
    image: `${season4}/dokumentasi/docum2_1.webp`,
    alt: "Suasana Pemantauan Karya",
  },
  {
    title: "Expert Talk",
    description: "Sesi inspiratif untuk berbagi cerita & pengalaman bersama narasumber yang hebat.",
    image: `${season4}/dokumentasi/docum8.webp`,
    alt: "Suasana interaksi dalam kegiatan Growpath",
  },
  {
    title: "Penampilan Band",
    description: "Memberikan tempat bagi para musisi untuk menampilkan karya musik yang mereka miliki.",
    image: `${season4}/dokumentasi/docum9.webp`,
    alt: "Suasana Penampilan Band",
  },
];

const competitionsData: CompetitionItem[] = [
  {
    id: "band",
    title: "Band Akustik",
    description: "Panggung untuk menampilkan musikalitas dan karya terbaik bersama group bandmu.",
    category: "Eksternal",
    motif: `${season4}/motif/motif2.png`,
    mark: "band",
    registrationUrl: "/info",
  },
  {
    id: "vocal",
    title: "Vokal Solo",
    description: "Tunjukkan skill bernyanyimu diatas panggung Growpath Season 4, dan menangkan hadiahnya.",
    category: "Eksternal",
    motif: `${season4}/motif/motif3.png`,
    mark: "vocal",
    registrationUrl: "/info",
  },
  {
    id: "pitching",
    title: "Video Pitching",
    description: "Tuangkan ide, kreativitas, dan inovasi bisnismu dalam bentuk video.",
    category: "Internal",
    motif: `${season4}/motif/motif2.png`,
    mark: "pitching",
    registrationUrl: "/pendaftaran/mahasiswa",
  },
  {
    id: "tenant",
    title: "Best Tenant",
    description: "Tampilkan pengalaman tenant yang menarik dan berkesan.",
    category: "Internal",
    motif: `${season4}/motif/motif3.png`,
    mark: "tenant",
    registrationUrl: "/pendaftaran/mahasiswa",
  },
  {
    id: "poster",
    title: "Poster",
    description: "Sampaikan gagasan dan kreativitas melalui karya poster.",
    category: "Internal",
    motif: `${season4}/motif/motif5.svg`,
    mark: "poster",
    registrationUrl: "/pendaftaran/mahasiswa",
  },
];

export default function HomePage() {
  return (
    <div data-section-animations data-animation-profile="vistara" className={`${poppins.className} overflow-hidden bg-[#fff9f0] text-[#30302f]`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <SectionAnimationsGsap />
      <section className="relative bg-[#fff9f0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: `url('${season4}/motif/motif2.png')`, backgroundSize: "150px" }}
        />
        <Container data-reveal-stagger className="relative grid min-h-[590px] items-center gap-8 py-16 pb-24 md:grid-cols-2 md:py-20 md:pb-28">
          <div data-reveal-item="left" className="order-last max-w-xl text-center md:order-none md:text-left">
            <div className="mb-7 flex items-center justify-center gap-4 md:justify-start">
              <Image src={`${season4}/logo/logointernal.png`} width={240} height={60} alt="Identitas Universitas Teknologi Yogyakarta" className="h-10 w-auto object-contain" priority />
            </div>
            <h1 className="text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl">Vistara <span className="text-[#e13b43]">Navakarya</span></h1>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-[#59534d] md:mx-0">
              Where Ideas Take Shape. Ruang bertemunya ide, kreativitas, dan kolaborasi untuk menumbuhkan karya baru.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link href="/info" className="inline-flex items-center justify-center rounded-md bg-[#e13b43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c92e37]">Jelajahi acara</Link>
              <Link href="/tentang-kami" className="inline-flex items-center justify-center rounded-md border border-[#30302f]/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white">Tentang Growpath</Link>
            </div>
          </div>
          <div data-reveal-item="right" className="relative order-first mx-auto flex h-[270px] w-full max-w-[360px] items-center justify-center md:order-none md:h-auto md:max-w-[470px] md:py-8">
            <Image src={`${season4}/motif/motif1.png`} width={500} height={500} alt="" className="absolute -rotate-5 left-6 top-2 w-20 opacity-70 animate-float-slow sm:left-0 sm:top-4 sm:w-24 md:w-32" />
            <div className="relative flex h-[230px] w-[72%] max-w-[300px] items-center justify-center rounded-[48%] bg-[#f6ebd5] sm:h-[260px] md:h-auto md:min-h-[390px] md:w-[90%] md:max-w-none lg:min-h-[450px]">
              <Image src={`${season4}/logo/gowpaths4.png`} width={410} height={500} alt="Logo UTY Growpath Expo Season 4" priority className="animate-home-logo-sway relative z-10 w-[62%]" />
              <Image src={`${season4}/motif/motif3.png`} width={100} height={100} alt="" className="absolute rotate-5 bottom-4 -right-2 w-12 animate-float-reverse sm:bottom-6 sm:right-2 sm:w-14 md:bottom-8 md:right-4 md:w-16 lg:w-20" />
            </div>
          </div>
        </Container>
      </section>

      <div className="relative z-10 h-0">
        <Image src={`${season4}/motif/banner.svg`} width={929} height={142} alt="Growpath Season 4" className="absolute left-[calc(50%+6px)] top-0 h-auto w-[calc(100%-2.5rem)] max-w-[680px] -translate-x-1/2 -translate-y-1/2 object-contain" />
      </div>

      <section aria-labelledby="video-heading" className="pt-24 pb-16 sm:pt-28 sm:pb-24">

        <Container data-reveal-stagger>
          <div data-reveal-item="up" className="mx-auto mb-10 max-w-2xl text-center">
            <h2 id="video-heading" className="mt-3 text-3xl font-bold tracking-tight text-[#2b4869] sm:text-4xl">
              Cerita Growpath dalam video
            </h2>
          </div>

          <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border-4 border-white bg-[#23201d] shadow-[0_28px_70px_-24px_rgba(43,72,105,0.35)] ring-1 ring-[#eadbbd]/70 sm:rounded-3xl">
            {youtubeVideoId ? (
              <YouTubeClickToLoad
                videoId={youtubeVideoId}
                title="Mengenal UTY Growpath Expo Season 4 | Cerita & Perjalanan"
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center">
                {/* Gambar backdrop dokumentasi */}
                <Image
                  src={`${season4}/dokumentasi/docum2.webp`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  alt="Dokumentasi kegiatan Growpath"
                  className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay gradasi cinematic */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1714]/90 via-[#1a1714]/40 to-[#1a1714]/30" />

                {/* Tombol Play Teaser */}
                <div className="relative z-10 flex flex-col items-center justify-center gap-4 px-4 text-center">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#e13b43] text-white shadow-lg transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="relative ml-1 h-7 w-7 sm:h-9 sm:w-9">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      Teaser Video
                    </span>
                    <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                      Video Growpath Season 4 segera hadir!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container data-reveal-stagger className="grid items-center gap-10 md:grid-cols-2">
          <div data-reveal-item="left" className="relative mx-auto w-full max-w-[480px] md:order-2">
            <Image src={`${season4}/motif/motif5.svg`} width={160} height={160} alt="" className="pointer-events-none absolute -left-3 bottom-3 -rotate-2 z-10 w-20 opacity-85 sm:-left-5 sm:w-24" />
            <Image src={`${season4}/motif/motif3.png`} width={150} height={150} alt="" className="pointer-events-none absolute -right-2 top-1 rotate-2 z-10 w-16 opacity-90 sm:right-3 sm:w-20" />
            <div className="relative aspect-[5/4] w-full" style={{ clipPath: "polygon(49% 0%, 60% 5%, 66% 1%, 73% 12%, 83% 16%, 80% 25%, 93% 34%, 88% 43%, 100% 52%, 91% 63%, 96% 72%, 83% 79%, 78% 94%, 66% 89%, 56% 100%, 46% 91%, 35% 97%, 28% 86%, 17% 88%, 16% 77%, 4% 69%, 10% 58%, 0% 50%, 8% 40%, 5% 30%, 19% 25%, 24% 14%, 36% 18%)" }}>
              <SmoothImage src={`${season4}/dokumentasi/docum1.webp`} fill sizes="(max-width: 768px) 100vw, 480px" alt="Tenant berinteraksi dengan pengunjung di Growpath" shellClassName="absolute inset-0" className="object-cover" />
            </div>
          </div>
          <div data-reveal-item="right" className="max-w-xl md:order-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ed8b36]/30 bg-[#ed8b36]/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#b85e17] uppercase">
              Tentang Growpath Expo
            </div>
            <h2 className="text-3xl leading-tight font-bold tracking-tight text-[#2b4869] sm:text-4xl">
              Satu ruang untuk banyak kemungkinan.
            </h2>
            <p className="mt-5 leading-7 text-[#625b54]">
              UTY Growpath Expo mempertemukan mahasiswa, komunitas, dan pelaku usaha dalam suasana yang merayakan ide serta karya. Season 4 membawa semangat baru, berakar pada keberagaman Nusantara, terbuka pada kolaborasi, dan berani membentuk masa depan.
            </p>
            <div className="mt-7">
              <Link
                href="/tentang-kami"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#e13b43] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#e13b43] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Kenali Growpath</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-[#f6ebd5] py-16 sm:py-20">
        <Image src={`${season4}/motif/motif2.png`} width={180} height={180} alt="" className="pointer-events-none absolute bottom-10 -left-2 w-28 opacity-[0.12] sm:left-10 sm:w-36" />
        <Image src={`${season4}/motif/motif3.png`} width={200} height={200} alt="" className="pointer-events-none absolute -right-3 top-10 w-28 opacity-[0.12] sm:right-8 sm:w-40" />
        <Container className="relative">
          <div data-reveal-item="up" className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold text-[#528bdd]">Terima kasih atas dukungannya</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Tumbuh bersama para mitra</h2>
          </div>
          <div data-reveal-stagger className="grid gap-6 md:grid-cols-2">
            <div data-reveal-item="up" className="flex min-h-56 flex-col items-center rounded-2xl bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#2b4869]">Sponsor</h3>
              <span className="mt-8 inline-flex rotate-[-4deg] items-center justify-center rounded-md border-2 border-double border-[#8d493a] px-5 py-3 text-sm font-bold tracking-[0.16em] text-[#8d493a] uppercase">Coming soon</span>
            </div>
            <div data-reveal-item="up" className="flex min-h-56 flex-col items-center rounded-2xl bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#2b4869]">Media partner</h3>
              <span className="mt-8 inline-flex rotate-[-4deg] items-center justify-center rounded-md border-2 border-double border-[#8d493a] px-5 py-3 text-sm font-bold tracking-[0.16em] text-[#8d493a] uppercase">Coming soon</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-[#f8e9c9] py-12 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: `url('${season4}/motif/motif2.png')`, backgroundSize: "150px" }} />
        <Container data-reveal-stagger data-sequence="classic">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
            <p data-reveal-item="up" className="mb-2 text-sm font-semibold text-[#8d493a]">Ekspresikan bakatmu di panggung</p>
            <h2 data-reveal-item="up" className="text-3xl font-bold text-[#30302f] sm:text-4xl">Open Talent Expo</h2>
          </div>

          <div>
            <OpenTalentSection />
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-[#e0b83e] py-12 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: `url('${season4}/motif/motif2.png')`, backgroundSize: "180px" }} />
        <Container data-reveal-stagger data-sequence="classic">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
            <p data-reveal-item="up" className="mb-2 text-sm font-semibold text-[#8d493a]">Tunjukkan bakat dan karyamu</p>
            <h2 data-reveal-item="up" className="text-3xl font-bold text-[#30302f] sm:text-4xl">Lomba Season 4</h2>
          </div>

          <div>
            <CompetitionBentoSection items={competitionsData} />
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-[#30302f] py-12 text-white sm:py-20">
        <Image src={`${season4}/motif/motif2.png`} width={240} height={240} alt="" className="pointer-events-none absolute -left-12 top-1/2 w-40 -translate-y-1/2 opacity-[0.16] sm:left-0 sm:w-52" />
        <Image src={`${season4}/motif/motif3.png`} width={240} height={300} alt="" className="pointer-events-none absolute -right-8 top-1/2 w-36 -translate-y-1/2 opacity-[0.16] sm:right-0 sm:w-48" />
        <Container className="relative">
          <div data-reveal-item="up" className="mb-8 text-center sm:mb-10">
            <p className="mb-2 text-sm font-semibold text-[#f7cb4d]">Bertemu, belajar, dan berkarya</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Rangkaian acara</h2>
          </div>

          <EventCardsCarousel items={eventCards} />
        </Container>
      </section>

      <ParticipantStats />

      <KilasBalikSection />
    </div>
  );
}
