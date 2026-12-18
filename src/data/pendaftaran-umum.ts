import type { Pendaftaran } from "@/types/content";

/**
 * Konten halaman pendaftaran tenant umum.
 *
 * TODO(handover): konten masih mengikuti materi Season 2 (2024) sebagai
 * contoh awal. Perbarui tanggal dan syarat mengikuti season berjalan.
 *
 * Kontak (telepon, email, media sosial) TIDAK disimpan di sini — semuanya
 * diambil dari `src/config/site.ts` supaya tidak ada dua sumber yang beda.
 */
export const pendaftaranUmum: Pendaftaran = {
  intro: [
    "Hai, kamu yang punya usaha keren!",
    "Ini saatnya kamu memperkenalkan produk atau jasa milikmu ke lebih banyak orang melalui acara Uty Growpath Expo. Yuk, tunjukkan kreativitas dan inovasi usahamu di event ini!",
  ],
  categories: [
    "Kuliner",
    "Kerajinan",
    "Industri Digital",
    "Jasa",
    "Bisnis Digital",
  ],
  requirements: [
    "Memiliki usaha yang sudah / baru berjalan.",
    "Usaha termasuk kedalam kategori yang sudah ditentukan.",
    "Produk atau jasa yang layak dikonsumsi untuk umum.",
  ],
  timeline: [
    { date: "10 Desember 2026", label: "Pembukaan Pendaftaran" },
    { date: "17 Desember 2026", label: "Penutupan Pendaftaran" },
    { date: "7 – 8 Januari 2027", label: "Sesi Penjualan" },
  ],
  htm: "125k/hari",
};
