export type VenueDay = 1 | 2;

export type VenueZoneCategory =
  | "tenant-mahasiswa"
  | "umk-external"
  | "ibistek-pkm"
  | "batik"
  | "stage"
  | "lounge-access"
  | "facility";

export interface VenueSpot {
  id: string;
  label: string;
  title: string;
  category: VenueZoneCategory;
  description: string;
  /** Nomor booth untuk Tenant Mahasiswa (Day 1: 1-79, Day 2: 1-77) */
  boothNumber?: number;
  /** True khusus untuk booth Tenant Mahasiswa yang terhubung ke API Cashflow */
  isKwuTenant: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  color: string;
}

export interface VenueColourKeyItem {
  category: VenueZoneCategory;
  color: string;
  secondaryColor?: string;
  label: string;
  shortDesc: string;
}

export interface VenueCategoryFilter {
  id: VenueZoneCategory | "all";
  label: string;
  color?: string;
  secondaryColor?: string;
}

export interface VenueMapConfig {
  day: VenueDay;
  svgPath: string;
  totalKwuBooths: number;
  pinkBoothEnd: number;
  spots: VenueSpot[];
  colourKeyItems: VenueColourKeyItem[];
  categoryFilters: VenueCategoryFilter[];
}

export const VENUE_MAP_WIDTH = 3510;
export const VENUE_MAP_HEIGHT = 1878;

export const ZONE_COLORS: Record<VenueZoneCategory, string> = {
  "tenant-mahasiswa": "#593FE0",
  "umk-external": "#9A6595",
  "ibistek-pkm": "#B98A23",
  batik: "#C6570F",
  stage: "#E13B43",
  "lounge-access": "#246DC0",
  facility: "#76AD5A",
};

interface RawBoothCoord {
  num: number;
  x: number;
  y: number;
}

const BOOTH_SIZE = 100;

/**
 * Koordinat eksak booth Tenant Mahasiswa yang diekstrak langsung dari SVG (viewBox 3510 x 1878).
 * Urutan & posisi mengikuti file day 1_vanue.svg dan day 2_vanue.svg.
 */
const SHARED_KWU_COORDS_1_TO_77: RawBoothCoord[] = [
  // Blok bawah baris bawah (1 - 16)
  { num: 1, x: 679, y: 1128 },
  { num: 2, x: 779, y: 1128 },
  { num: 3, x: 966, y: 1128 },
  { num: 4, x: 1066, y: 1128 },
  { num: 5, x: 1253, y: 1128 },
  { num: 6, x: 1353, y: 1128 },
  { num: 7, x: 1540, y: 1128 },
  { num: 8, x: 1640, y: 1128 },
  { num: 9, x: 1827, y: 1128 },
  { num: 10, x: 1927, y: 1128 },
  { num: 11, x: 2114, y: 1128 },
  { num: 12, x: 2214, y: 1128 },
  { num: 13, x: 2401, y: 1128 },
  { num: 14, x: 2501, y: 1128 },
  { num: 15, x: 2690, y: 1128 },
  { num: 16, x: 2790, y: 1128 },

  // Blok bawah baris atas (28 - 17 dari kiri ke kanan)
  { num: 28, x: 679, y: 1028 },
  { num: 27, x: 779, y: 1028 },
  { num: 26, x: 966, y: 1028 },
  { num: 25, x: 1066, y: 1028 },
  { num: 24, x: 1253, y: 1028 },
  { num: 23, x: 1353, y: 1028 },
  { num: 22, x: 1540, y: 1028 },
  { num: 21, x: 1640, y: 1028 },
  { num: 20, x: 1827, y: 1028 },
  { num: 19, x: 1927, y: 1028 },
  { num: 18, x: 2114, y: 1028 },
  { num: 17, x: 2214, y: 1028 },

  // Lorong tengah bawah (29 - 44)
  { num: 29, x: 679, y: 870 },
  { num: 30, x: 800, y: 870 },
  { num: 31, x: 921, y: 870 },
  { num: 32, x: 1043, y: 870 },
  { num: 33, x: 1164, y: 870 },
  { num: 34, x: 1287, y: 870 },
  { num: 35, x: 1408, y: 870 },
  { num: 36, x: 1529, y: 870 },
  { num: 37, x: 1651, y: 870 },
  { num: 38, x: 1772, y: 870 },
  { num: 39, x: 1895, y: 870 },
  { num: 40, x: 2016, y: 870 },
  { num: 41, x: 2137, y: 870 },
  { num: 42, x: 2259, y: 870 },
  { num: 43, x: 2380, y: 870 },
  { num: 44, x: 2503, y: 870 },

  // Lorong tengah atas (45 - 60)
  { num: 45, x: 679, y: 650 },
  { num: 46, x: 800, y: 650 },
  { num: 47, x: 921, y: 650 },
  { num: 48, x: 1043, y: 650 },
  { num: 49, x: 1164, y: 650 },
  { num: 50, x: 1287, y: 650 },
  { num: 51, x: 1408, y: 650 },
  { num: 52, x: 1529, y: 650 },
  { num: 53, x: 1651, y: 650 },
  { num: 54, x: 1772, y: 650 },
  { num: 55, x: 1895, y: 650 },
  { num: 56, x: 2016, y: 650 },
  { num: 57, x: 2137, y: 650 },
  { num: 58, x: 2259, y: 650 },
  { num: 59, x: 2380, y: 650 },
  { num: 60, x: 2503, y: 650 },

  // Blok atas baris bawah (68 - 61 dari kiri ke kanan)
  { num: 68, x: 1354, y: 490 },
  { num: 67, x: 1454, y: 490 },
  { num: 66, x: 1641, y: 490 },
  { num: 65, x: 1741, y: 490 },
  { num: 64, x: 1928, y: 490 },
  { num: 63, x: 2028, y: 490 },
  { num: 62, x: 2215, y: 490 },
  { num: 61, x: 2315, y: 490 },

  // Blok atas baris atas (69 - 77 dari kiri ke kanan)
  { num: 69, x: 1354, y: 390 },
  { num: 70, x: 1454, y: 390 },
  { num: 71, x: 1641, y: 390 },
  { num: 72, x: 1741, y: 390 },
  { num: 73, x: 1928, y: 390 },
  { num: 74, x: 2028, y: 390 },
  { num: 75, x: 2215, y: 390 },
  { num: 76, x: 2315, y: 390 },
  { num: 77, x: 2502, y: 390 },
];

const DAY1_EXTRA_KWU_COORDS: RawBoothCoord[] = [
  { num: 78, x: 2602, y: 390 },
  { num: 79, x: 2790, y: 390 },
];

function buildStudentTenantBoothSpots(day: VenueDay): VenueSpot[] {
  const pinkBoothEnd = day === 1 ? 10 : 11;
  const coords =
    day === 1
      ? [...SHARED_KWU_COORDS_1_TO_77, ...DAY1_EXTRA_KWU_COORDS]
      : SHARED_KWU_COORDS_1_TO_77;

  return coords
    .slice()
    .sort((a, b) => a.num - b.num)
    .map(({ num, x, y }) => {
      const isPinkZone = num <= pinkBoothEnd;
      return {
        id: `booth-${num}`,
        boothNumber: num,
        isKwuTenant: true,
        label: String(num),
        title: `Booth #${num}`,
        category: "tenant-mahasiswa",
        description: `Booth Tenant Mahasiswa UTY Growpath Expo Season 4 (Nomor ${num}).`,
        x,
        y,
        w: BOOTH_SIZE,
        h: BOOTH_SIZE,
        rx: 14,
        color: isPinkZone ? "#D96A91" : "#593FE0",
      };
    });
}

// 18 booth UMK Eksternal 3x2 (12 baris paling atas + 6 di kiri baris 2-3)
const UMK_EXTERNAL_COORDS: { id: string; label: string; x: number; y: number }[] = [
  // Baris paling atas (12 booth)
  { id: "umk-1", label: "UMK Eksternal 1", x: 679, y: 230 },
  { id: "umk-2", label: "UMK Eksternal 2", x: 866, y: 230 },
  { id: "umk-3", label: "UMK Eksternal 3", x: 1055, y: 230 },
  { id: "umk-4", label: "UMK Eksternal 4", x: 1243, y: 230 },
  { id: "umk-5", label: "UMK Eksternal 5", x: 1432, y: 230 },
  { id: "umk-6", label: "UMK Eksternal 6", x: 1620, y: 230 },
  { id: "umk-7", label: "UMK Eksternal 7", x: 1809, y: 230 },
  { id: "umk-8", label: "UMK Eksternal 8", x: 1997, y: 230 },
  { id: "umk-9", label: "UMK Eksternal 9", x: 2186, y: 230 },
  { id: "umk-10", label: "UMK Eksternal 10", x: 2374, y: 230 },
  { id: "umk-11", label: "UMK Eksternal 11", x: 2563, y: 230 },
  { id: "umk-12", label: "UMK Eksternal 12", x: 2752, y: 230 },
  // Kiri baris kedua & ketiga (6 booth)
  { id: "umk-13", label: "UMK Eksternal 13", x: 679, y: 390 },
  { id: "umk-14", label: "UMK Eksternal 14", x: 679, y: 490 },
  { id: "umk-15", label: "UMK Eksternal 15", x: 904, y: 390 },
  { id: "umk-16", label: "UMK Eksternal 16", x: 904, y: 490 },
  { id: "umk-17", label: "UMK Eksternal 17", x: 1129, y: 390 },
  { id: "umk-18", label: "UMK Eksternal 18", x: 1129, y: 490 },
];

const UMK_EXTERNAL_SPOTS: VenueSpot[] = UMK_EXTERNAL_COORDS.map((item) => ({
  id: item.id,
  isKwuTenant: false,
  label: "UMK 3x2",
  title: `${item.label} (3x2m)`,
  category: "umk-external",
  description:
    "Area tenant eksternal & UMKM umum berukuran 3x2 meter yang turut meramaikan UTY Growpath Expo Season 4.",
  x: item.x,
  y: item.y,
  w: 138,
  h: 100,
  rx: 14,
  color: ZONE_COLORS["umk-external"],
}));

const STATIC_AREA_SPOTS: VenueSpot[] = [
  // Baris bawah kiri: IBISTEK + 2 PKM
  {
    id: "ibistek",
    isKwuTenant: false,
    label: "IBISTEK",
    title: "Booth IBISTEK",
    category: "ibistek-pkm",
    description:
      "Stand Inkubator Bisnis dan Teknologi (IBISTEK) UTY yang menampilkan program pembinaan startup dan inovasi bisnis kampus.",
    x: 679,
    y: 1300,
    w: 247,
    h: 100,
    rx: 14,
    color: ZONE_COLORS["ibistek-pkm"],
  },
  {
    id: "pkm-1",
    isKwuTenant: false,
    label: "PKM",
    title: "Booth PKM 1",
    category: "ibistek-pkm",
    description:
      "Area pameran karya dan inovasi Program Kreativitas Mahasiswa (PKM) Universitas Teknologi Yogyakarta.",
    x: 927,
    y: 1300,
    w: 247,
    h: 100,
    rx: 14,
    color: ZONE_COLORS["ibistek-pkm"],
  },
  {
    id: "pkm-2",
    isKwuTenant: false,
    label: "PKM",
    title: "Booth PKM 2",
    category: "ibistek-pkm",
    description:
      "Area pameran karya dan inovasi Program Kreativitas Mahasiswa (PKM) Universitas Teknologi Yogyakarta.",
    x: 1175,
    y: 1300,
    w: 247,
    h: 100,
    rx: 14,
    color: ZONE_COLORS["ibistek-pkm"],
  },

  // Baris bawah tengah: Ruang Santai
  {
    id: "ruang-santai",
    isKwuTenant: false,
    label: "Ruang Santai",
    title: "Ruang Santai Pengunjung",
    category: "lounge-access",
    description:
      "Area istirahat bersama yang disediakan bagi pengunjung untuk duduk santai dan menikmati kuliner dari tenant expo.",
    x: 1422,
    y: 1300,
    w: 1230,
    h: 100,
    rx: 16,
    color: ZONE_COLORS["lounge-access"],
  },

  // Baris bawah kanan: Booth Stand Batik
  {
    id: "stand-batik",
    isKwuTenant: false,
    label: "Booth Stand Batik",
    title: "Booth Stand Batik",
    category: "batik",
    description:
      "Area khusus pameran dan stand batik pilihan yang hadir di sisi selatan dekat Ruang Santai.",
    x: 2652,
    y: 1300,
    w: 246,
    h: 100,
    rx: 14,
    color: ZONE_COLORS.batik,
  },

  // Zona Panggung & Pendukung
  {
    id: "zona-audience",
    isKwuTenant: false,
    label: "Zona Audience",
    title: "Zona Audience",
    category: "stage",
    description:
      "Area utama penonton untuk menyaksikan penampilan hiburan, talkshow, dan sesi awarding di Main Stage.",
    x: 2689,
    y: 620,
    w: 380,
    h: 380,
    rx: 16,
    color: "#F7CB4D",
  },
  {
    id: "stage",
    isKwuTenant: false,
    label: "Stage",
    title: "Main Stage",
    category: "stage",
    description:
      "Panggung utama UTY Growpath Expo Season 4 untuk seluruh rangkaian penampilan, talkshow, dan pengumuman pemenang.",
    x: 3069,
    y: 620,
    w: 120,
    h: 380,
    rx: 8,
    color: "#E13B43",
  },
  {
    id: "back-stage",
    isKwuTenant: false,
    label: "Back Stage",
    title: "Back Stage",
    category: "stage",
    description:
      "Area persiapan khusus pengisi acara, pembicara, dan kru panggung utama.",
    x: 3189,
    y: 620,
    w: 150,
    h: 380,
    rx: 8,
    color: "#7B2025",
  },
  {
    id: "sound-man",
    isKwuTenant: false,
    label: "Sound man",
    title: "Booth Sound Man",
    category: "stage",
    description:
      "Pusat kendali audio, pencahayaan, dan teknis tata suara panggung utama.",
    x: 3070,
    y: 520,
    w: 100,
    h: 100,
    rx: 14,
    color: "#D94F8A",
  },

  // Akses Pintu (Gate, Entrance, Exit)
  {
    id: "gate-audience",
    isKwuTenant: false,
    label: "Gate",
    title: "Gate Zona Audience",
    category: "lounge-access",
    description:
      "Akses masuk pengunjung menuju area Zona Audience di depan panggung utama.",
    x: 2689,
    y: 720,
    w: 50,
    h: 180,
    rx: 12,
    color: "#528DD0",
  },
  {
    id: "exit",
    isKwuTenant: false,
    label: "EXIT",
    title: "Pintu Keluar (EXIT)",
    category: "lounge-access",
    description:
      "Akses pintu keluar utama pengunjung yang terletak di sisi timur laut (kiri atas) denah venue.",
    x: 238,
    y: 280,
    w: 100,
    h: 180,
    rx: 16,
    color: "#528DD0",
  },
  {
    id: "entrance",
    isKwuTenant: false,
    label: "Entrance",
    title: "Pintu Masuk Utama (Entrance)",
    category: "lounge-access",
    description:
      "Gerbang masuk utama pengunjung menuju area pameran setelah melakukan registrasi/check-in.",
    x: 346,
    y: 1360,
    w: 180,
    h: 150,
    rx: 18,
    color: "#528DD0",
  },

  // Fasilitas & Area Foto
  {
    id: "regist",
    isKwuTenant: false,
    label: "Regist",
    title: "Meja Registrasi & Check-In",
    category: "facility",
    description:
      "Titik registrasi dan verifikasi kehadiran pengunjung tepat di luar pintu masuk utama.",
    x: 247,
    y: 1533,
    w: 100,
    h: 100,
    rx: 14,
    color: "#A5BD4F",
  },
  {
    id: "photo-booth",
    isKwuTenant: false,
    label: "Photo booth",
    title: "Area Photo Booth",
    category: "facility",
    description:
      "Spot foto resmi UTY Growpath Expo Season 4 di area luar dekat pintu masuk utama.",
    x: 527,
    y: 1533,
    w: 100,
    h: 100,
    rx: 14,
    color: "#30302F",
  },
  {
    id: "photo-box",
    isKwuTenant: false,
    label: "Photo box",
    title: "Area Photo Box",
    category: "facility",
    description:
      "Spot foto instan (Photo Box) di pojok kanan atas venue dekat area panggung.",
    x: 3067,
    y: 230,
    w: 100,
    h: 100,
    rx: 14,
    color: "#76AD5A",
  },
];

function buildColourKeyItems(day: VenueDay): VenueColourKeyItem[] {
  const totalBooths = day === 1 ? 79 : 77;

  return [
    {
      category: "tenant-mahasiswa",
      color: "#593FE0",
      secondaryColor: "#D96A91",
      label: "Tenant Mahasiswa",
      shortDesc: `Booth No.1-${totalBooths}`,
    },
    {
      category: "umk-external",
      color: "#9A6595",
      secondaryColor: "#F1C2ED",
      label: "UMKM Eksternal",
      shortDesc: "18 booth tenant umum",
    },
    {
      category: "ibistek-pkm",
      color: "#B98A23",
      secondaryColor: "#F7CB4D",
      label: "IBISTEK & PKM",
      shortDesc: "Booth internal kampus",
    },
    {
      category: "batik",
      color: "#C6570F",
      secondaryColor: "#ED8B36",
      label: "Booth Stand Batik",
      shortDesc: "Area pameran batik",
    },
    {
      category: "stage",
      color: "#E13B43",
      secondaryColor: "#F7CB4D",
      label: "Stage & Audience",
      shortDesc: "Panggung, backstage & soundman",
    },
    {
      category: "lounge-access",
      color: "#246DC0",
      secondaryColor: "#528DD0",
      label: "Ruang Santai & Akses",
      shortDesc: "Tempat istirahat, Pintu masuk & keluar",
    },
    {
      category: "facility",
      color: "#76AD5A",
      secondaryColor: "#30302F",
      label: "Regist & Area Foto",
      shortDesc: "Tempat registrasi & photo booth",
    },
  ];
}

export const VENUE_CATEGORY_FILTERS: VenueCategoryFilter[] = [
  { id: "all", label: "Semua Area" },
  {
    id: "tenant-mahasiswa",
    label: "Tenant Mahasiswa",
    color: "#593FE0",
    secondaryColor: "#D96A91",
  },
  { id: "umk-external", label: "UMK Eksternal", color: "#9A6595" },
  { id: "ibistek-pkm", label: "IBISTEK & PKM", color: "#B98A23" },
  { id: "batik", label: "Stand Batik", color: "#C6570F" },
  { id: "stage", label: "Stage & Audience", color: "#E13B43" },
  { id: "lounge-access", label: "Ruang Santai & Gate", color: "#246DC0" },
  { id: "facility", label: "Regist & Foto", color: "#76AD5A" },
];

const VENUE_MAP_CONFIGS: Record<VenueDay, VenueMapConfig> = {
  1: {
    day: 1,
    svgPath: "/images/2026/season4/map/day%201_vanue.svg",
    totalKwuBooths: 79,
    pinkBoothEnd: 10,
    spots: [
      ...buildStudentTenantBoothSpots(1),
      ...UMK_EXTERNAL_SPOTS,
      ...STATIC_AREA_SPOTS,
    ],
    colourKeyItems: buildColourKeyItems(1),
    categoryFilters: VENUE_CATEGORY_FILTERS,
  },
  2: {
    day: 2,
    svgPath: "/images/2026/season4/map/day%202_vanue.svg",
    totalKwuBooths: 77,
    pinkBoothEnd: 11,
    spots: [
      ...buildStudentTenantBoothSpots(2),
      ...UMK_EXTERNAL_SPOTS,
      ...STATIC_AREA_SPOTS,
    ],
    colourKeyItems: buildColourKeyItems(2),
    categoryFilters: VENUE_CATEGORY_FILTERS,
  },
};

export function getVenueMapConfig(day: VenueDay): VenueMapConfig {
  return VENUE_MAP_CONFIGS[day];
}
