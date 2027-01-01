import type { VenueDay } from "@/data/venue-map";

/**
 * Daftar Kategori Usaha sesuai sistem Cashflow.
 * Tetap menerima string lain jika ke depan ada penambahan kategori baru dari API.
 */
export type TenantBusinessCategory =
  | "Kuliner"
  | "Kerajinan"
  | "Industri Digital"
  | "Jasa"
  | "Bisnis Digital"
  | (string & {});

export interface TenantMenuItem {
  id: string;
  name: string;
  price: number;
  note?: string;
}

export interface VenueTenant {
  boothNumber: number;
  tenantName: string;
  category?: TenantBusinessCategory | null;
  menus: TenantMenuItem[];
}

export interface VenueTenantsPayload {
  /** Hari aktif yang ditentukan dari sisi admin / API Cashflow */
  activeDay: VenueDay;
  tenants: VenueTenant[];
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Menyesuaikan label daftar item berdasarkan Kategori Usaha dari Cashflow.
 */
export function getTenantItemListHeading(category?: string | null): string {
  const normalized = (category ?? "").trim().toLowerCase();
  if (normalized === "kuliner") return "Daftar Menu & Harga";
  if (normalized === "jasa") return "Daftar Layanan & Harga";
  return "Daftar Produk & Harga";
}

export function getTenantEmptyItemsText(category?: string | null): string {
  const normalized = (category ?? "").trim().toLowerCase();
  if (normalized === "kuliner") {
    return "Daftar menu untuk tenant ini belum ditambahkan.";
  }
  if (normalized === "jasa") {
    return "Daftar layanan untuk tenant ini belum ditambahkan.";
  }
  return "Daftar produk untuk tenant ini belum ditambahkan.";
}

export interface FetchVenueTenantsOptions {
  signal?: AbortSignal;
}

/**
 * Service fetch seluruh data tenant sekaligus di awal beserta hari aktif (activeDay).
 * Secara default memanggil Route Handler internal `/api/venue-tenants` (atau URL override
 * pada NEXT_PUBLIC_CASHFLOW_VENUE_API_URL).
 */
export async function fetchVenueTenants(
  options: FetchVenueTenantsOptions = {},
): Promise<VenueTenantsPayload> {
  const { signal } = options;
  const endpoint =
    process.env.NEXT_PUBLIC_CASHFLOW_VENUE_API_URL || "/api/venue-tenants";

  const response = await fetch(endpoint, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
    cache: "no-store",
  });

  if (!response.ok) {
    let serverMessage: string | undefined;
    try {
      const errBody = (await response.json()) as { message?: string; error?: string };
      serverMessage = errBody.message || errBody.error;
    } catch {
      // Abaikan jika body error bukan JSON
    }
    throw new Error(
      serverMessage || `Gagal memuat data tenant (HTTP ${response.status}).`,
    );
  }

  const json = (await response.json()) as Partial<VenueTenantsPayload>;
  const resolvedDay: VenueDay = json.activeDay === 2 ? 2 : 1;
  const resolvedTenants = Array.isArray(json.tenants) ? json.tenants : [];

  return {
    activeDay: resolvedDay,
    tenants: resolvedTenants,
  };
}
