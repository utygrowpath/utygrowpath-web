/**
 * Konfigurasi global event.
 *
 * SEMUA hal yang berubah setiap tahun (nama, tahun, tanggal, kontak, media sosial)
 * HARUS diubah di file ini saja. Jangan menulis tahun atau nama event langsung
 * di dalam komponen agar serah terima tahun depan cukup mengedit satu file.
 */
export const siteConfig = {
  name: "UtyGrowPath",
  year: 2026,
  tagline: "Tumbuh bersama, berkarya nyata.",
  description:
    "UtyGrowPath adalah event tahunan yang mempertemukan tenant, komunitas, dan panitia untuk tumbuh bersama.",
  url: "https://utygrowpath-web.vercel.app",
  email: "growpathexpo.4@gmail.com",
  address:
    "Jl. Siliwangi Jl. Jombor Lor, Mlati Krajan, Sendangadi, Kec. Mlati, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55284 (UTY Kampus 1)",
  phones: [
    { number: "+62 812-3914-4964", contact: "Thania", tel: "+6281239144964" },
    { number: "+62 852-9258-0054", contact: "Pak Adi", tel: "+6285292580054" },
  ],
  socials: {
    instagram: "https://www.instagram.com/utygrowpath.expo?xtok=eXQ2dzlnY2wxYmNh",
    tiktok: "https://www.tiktok.com/@utygrowpath.expo?_r=1&_t=ZS-9BLTj3wHrBH",
    youtube: "",
    website: "utygrowpath.com",
    linkedin: "https://www.linkedin.com/company/utygrowpath/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
