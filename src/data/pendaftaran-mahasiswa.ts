import type { Pendaftaran } from "@/types/content";

/**
 * Konten halaman pendaftaran tenant mahasiswa (KWU).
 *
 * TODO(handover): konten diambil dari materi Season 2 sebagai contoh awal.
 * Perbarui tanggal dan syarat mengikuti season berjalan.
 *
 * Kontak (telepon, email, media sosial) TIDAK disimpan di sini — semuanya
 * diambil dari `src/config/site.ts` supaya tidak ada dua sumber yang beda.
 */
export const pendaftaranMahasiswa: Pendaftaran = {
  intro: [
    "Hai, wirausahawan muda! Wiranusa punya kabar seru nih buat kalian.",
    "Uty Growpath Expo membuka panggung buat kamu yang ingin ngenalin bisnismu ke banyak orang. Yuk, tunjukkan kreativitasmu dan jadilah bagian dari tenant kami.",
  ],
  categories: [
    "Kuliner",
    "Kerajinan",
    "Jasa",
    "Industri",
    "Bisnis Digital",
  ],
  requirements: [
    "Wajib untuk Mahasiswa/i aktif yang sedang menempuh mata kuliah Kewirausahaan.",
    "Stand bersifat Tim/Kelompok.",
    "Wajib mengikuti seluruh serangkaian & tahapan UTY Growpath Expo.",
  ],
  timeline: [
    { date: "7 Desember 2026", label: "Pembukaan Pendaftaran" },
    { date: "12 Desember 2026", label: "Penutupan Pendaftaran" },
    { date: "7 – 8 Januari 2026", label: "Sesi Penjualan" },
  ],
  htm: "FREE!",
};
