import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baseUrl = siteConfig.url.replace(/\/$/, "");
const ogImageUrl = `${baseUrl}/images/2026/season4/logo/gowpaths4.png`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "UTY Growpath Expo",
      alternateName: ["UTY Growpath S4", "Growpath UTY", "Vistara Navakarya"],
      description: siteConfig.description,
      inLanguage: "id-ID",
    },
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "UTY Growpath Expo",
      url: baseUrl,
      logo: ogImageUrl,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Jl. Siliwangi Jl. Jombor Lor, Mlati Krajan, Sendangadi, Kec. Mlati",
        addressLocality: "Sleman",
        addressRegion: "DI Yogyakarta",
        postalCode: "55284",
        addressCountry: "ID",
      },
      sameAs: Object.values(siteConfig.socials).filter(Boolean),
    },
    {
      "@type": "Event",
      "@id": `${baseUrl}/#event`,
      name: "UTY Growpath Expo Season 4 – Vistara Navakarya",
      description:
        "Ajang pameran kewirausahaan, kompetisi bisnis, open talent, workshop, dan kolaborasi kreatif mahasiswa Universitas Teknologi Yogyakarta.",
      url: baseUrl,
      image: [ogImageUrl],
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
        "@id": `${baseUrl}/#organization`,
      },
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "UTY Growpath Expo Season 4 – Vistara Navakarya",
    template: "%s | UTY Growpath Expo",
  },
  description: siteConfig.description,
  keywords: [
    "UTY Growpath",
    "UTY Growpath Expo",
    "Growpath UTY",
    "Vistara Navakarya",
    "kewirausahaan mahasiswa UTY",
    "expo mahasiswa Yogyakarta",
    "Universitas Teknologi Yogyakarta",
  ],
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: baseUrl,
    siteName: "UTY Growpath Expo",
    title: "UTY Growpath Expo Season 4 – Vistara Navakarya",
    description: siteConfig.description,
    images: [
      {
        url: ogImageUrl,
        width: 410,
        height: 500,
        alt: "Logo UTY Growpath Expo Season 4",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "UTY Growpath Expo Season 4 – Vistara Navakarya",
    description: siteConfig.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "tgSZgcnNOuClwXGUZTUMg09euKt48IYVd1m2AQ_nBOQ",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-[#fff9f0] antialiased overscroll-y-none`}
    >
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-[#fff9f0] overscroll-y-none">
        <Script id="splash-pre-hydration-lock" strategy="beforeInteractive">
          {`(function(){var path=location.pathname;if(path==='/peserta'||path==='/tentang-kami'||path==='/_not-found'){return;}try{if(sessionStorage.getItem('uty_growpath_splash_viewed')){return;}}catch(e){}document.documentElement.classList.add('splash-active');})();`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
