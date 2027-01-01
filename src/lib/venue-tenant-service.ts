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
  description?: string;
  stock?: number | null;
  isOutOfStock?: boolean;
}

export interface VenueTenant {
  id: string;
  boothNumber: number;
  tenantName: string;
  category?: TenantBusinessCategory | null;
}

export interface VenueTenantsPayload {
  /** Hari aktif yang ditentukan dari sisi admin / API Cashflow */
  activeDay: VenueDay;
  tenants: VenueTenant[];
}

export interface VenueTenantProductsPayload {
  products: TenantMenuItem[];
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

export function getTenantItemsLoadingText(category?: string | null): string {
  const normalized = (category ?? "").trim().toLowerCase();
  if (normalized === "kuliner") return "Memuat daftar menu...";
  if (normalized === "jasa") return "Memuat daftar layanan...";
  return "Memuat daftar produk...";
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

export interface FetchSignalOptions {
  signal?: AbortSignal;
  bypassCache?: boolean;
}

async function parseErrorMessage(
  response: Response,
  fallbackMessage: string,
): Promise<string> {
  try {
    const errBody = (await response.json()) as {
      message?: string;
      error?: string;
    };
    return errBody.message || errBody.error || fallbackMessage;
  } catch {
    return fallbackMessage;
  }
}

/**
 * Fetch daftar seluruh tenant aktif sekaligus di awal saat halaman dibuka.
 */
export async function fetchVenueTenants(
  options: FetchSignalOptions = {},
): Promise<VenueTenantsPayload> {
  const { signal, bypassCache = false } = options;

  const response = await fetch("/api/venue-tenants", {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
    cache: bypassCache ? "reload" : "default",
  });

  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      `Gagal memuat data tenant (HTTP ${response.status}).`,
    );
    throw new Error(message);
  }

  const json = (await response.json()) as Partial<VenueTenantsPayload>;
  const resolvedDay: VenueDay = json.activeDay === 2 ? 2 : 1;
  const resolvedTenants = Array.isArray(json.tenants) ? json.tenants : [];

  return {
    activeDay: resolvedDay,
    tenants: resolvedTenants,
  };
}

/**
 * Fetch daftar produk/menu aktif milik 1 tenant saat booth diklik.
 */
export async function fetchVenueTenantProducts(
  tenantId: string,
  options: FetchSignalOptions = {},
): Promise<TenantMenuItem[]> {
  const { signal, bypassCache = false } = options;

  const response = await fetch(
    `/api/venue-tenants/${encodeURIComponent(tenantId)}/products`,
    {
      method: "GET",
      headers: { Accept: "application/json" },
      signal,
      cache: bypassCache ? "reload" : "default",
    },
  );

  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      `Gagal memuat daftar produk (HTTP ${response.status}).`,
    );
    throw new Error(message);
  }

  const json = (await response.json()) as Partial<VenueTenantProductsPayload>;
  return Array.isArray(json.products) ? json.products : [];
}
