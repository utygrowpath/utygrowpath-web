import type { VenueDay } from "@/data/venue-map";
import type {
  TenantBusinessCategory,
  TenantMenuItem,
  VenueTenant,
  VenueTenantsPayload,
} from "@/lib/venue-tenant-service";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const BUSINESS_CATEGORY_LABELS: Record<string, TenantBusinessCategory> = {
  kuliner: "Kuliner",
  kerajinan: "Kerajinan",
  "industri-digital": "Industri Digital",
  jasa: "Jasa",
  "bisnis-digital": "Bisnis Digital",
};

export class CashflowApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "CashflowApiError";
    this.status = status;
  }
}

interface CashflowExternalTenantRaw {
  id?: unknown;
  name?: unknown;
  tenantNumber?: unknown;
  eventDay?: unknown;
  tenantType?: unknown;
  businessCategory?: unknown;
  status?: unknown;
}

interface CashflowExternalTenantsResponseRaw {
  activeDay?: unknown;
  activeEventDay?: unknown;
  eventDay?: unknown;
  tenants?: unknown;
  error?: unknown;
}

interface CashflowExternalProductRaw {
  id?: unknown;
  name?: unknown;
  description?: unknown;
  price?: unknown;
  stock?: unknown;
  category?: unknown;
  active?: unknown;
}

interface CashflowExternalProductsResponseRaw {
  products?: unknown;
  error?: unknown;
}

function getCashflowConfig(): { baseUrl: string; apiKey: string } {
  const rawBaseUrl = process.env.CASHFLOW_API_URL?.trim() ?? "";
  const apiKey = process.env.UTYGROWPATH_API_KEY?.trim() ?? "";

  if (!rawBaseUrl) {
    throw new CashflowApiError(
      "Konfigurasi CASHFLOW_API_URL belum diatur di server.",
      503,
    );
  }
  if (!apiKey) {
    throw new CashflowApiError(
      "Konfigurasi UTYGROWPATH_API_KEY belum diatur di server.",
      503,
    );
  }

  return {
    baseUrl: rawBaseUrl.replace(/\/+$/, ""),
    apiKey,
  };
}

export function isValidTenantUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

export function mapBusinessCategorySlug(
  slug: unknown,
): TenantBusinessCategory | null {
  if (typeof slug !== "string") return null;
  const trimmed = slug.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (BUSINESS_CATEGORY_LABELS[lower]) {
    return BUSINESS_CATEGORY_LABELS[lower];
  }

  // Fallback rapi apabila di masa depan ada penambahan slug kategori baru
  return trimmed
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function resolveActiveDay(
  raw: CashflowExternalTenantsResponseRaw,
  rawTenants: CashflowExternalTenantRaw[],
): VenueDay {
  // 1. Prioritas utama: field hari aktif dari sistem admin Cashflow (bila sudah tersedia di API)
  const apiDayCandidate =
    raw.activeDay ?? raw.activeEventDay ?? raw.eventDay ?? null;
  if (apiDayCandidate === 2 || apiDayCandidate === "2") return 2;
  if (apiDayCandidate === 1 || apiDayCandidate === "1") return 1;

  // 2. Override opsional dari environment variable web utama bila diperlukan
  const envDay = process.env.VENUE_ACTIVE_DAY?.trim();
  if (envDay === "2") return 2;
  if (envDay === "1") return 1;

  // 3. Fallback cerdas sebelum field activeDay ditambahkan di DB Cashflow:
  // Jika hanya ada tenant aktif di Day 2 dan tidak ada di Day 1, tampilkan Day 2; selain itu Day 1.
  const hasDay1 = rawTenants.some((t) => t.eventDay === 1);
  const hasDay2 = rawTenants.some((t) => t.eventDay === 2);
  if (!hasDay1 && hasDay2) return 2;

  return 1;
}

async function fetchFromCashflow<T>(path: string): Promise<T> {
  const { baseUrl, apiKey } = getCashflowConfig();
  const url = `${baseUrl}${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-api-key": apiKey,
      },
      next: { revalidate: 15 },
      signal: AbortSignal.timeout(10000),
    });
  } catch (error) {
    console.error(`[Cashflow API] Gagal menghubungi ${path}:`, error);
    throw new CashflowApiError(
      "Tidak dapat terhubung ke server katalog tenant. Silakan coba lagi.",
      502,
    );
  }

  let json: unknown = null;
  try {
    json = await response.json();
  } catch {
    // Abaikan jika bukan JSON
  }

  if (!response.ok) {
    const upstreamError =
      typeof json === "object" &&
      json !== null &&
      "error" in json &&
      typeof (json as { error?: unknown }).error === "string"
        ? (json as { error: string }).error
        : null;

    console.error(
      `[Cashflow API] HTTP ${response.status} dari ${path}:`,
      upstreamError,
    );

    if (response.status === 401 || response.status === 403) {
      throw new CashflowApiError(
        "Autentikasi API katalog tenant gagal. Periksa konfigurasi API key.",
        502,
      );
    }

    throw new CashflowApiError(
      upstreamError || `Gagal memuat data dari Cashflow (HTTP ${response.status}).`,
      response.status >= 500 ? 502 : response.status,
    );
  }

  return json as T;
}

/**
 * Mengambil daftar tenant aktif dari Cashflow dan memetakannya sesuai hari aktif.
 */
export async function fetchActiveVenueTenantsFromCashflow(): Promise<VenueTenantsPayload> {
  const raw = await fetchFromCashflow<CashflowExternalTenantsResponseRaw>(
    "/api/external/tenants?status=aktif",
  );

  const rawList = Array.isArray(raw?.tenants)
    ? (raw.tenants as CashflowExternalTenantRaw[])
    : [];

  const activeDay = resolveActiveDay(raw ?? {}, rawList);
  const maxBoothNumber = activeDay === 1 ? 79 : 77;

  const tenants: VenueTenant[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;

    // Pastikan hanya tenant aktif dan bukan tenant eksternal "umum" (tenantType === "kwu" atau null tetap masuk)
    if (typeof item.status === "string" && item.status !== "aktif") continue;
    if (item.tenantType === "umum") continue;

    // Filter sesuai hari aktif
    if (item.eventDay !== activeDay) continue;

    const id = typeof item.id === "string" ? item.id.trim() : "";
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const num =
      typeof item.tenantNumber === "number" && Number.isInteger(item.tenantNumber)
        ? item.tenantNumber
        : null;

    if (!id || !name || num === null || num < 1 || num > maxBoothNumber) {
      continue;
    }

    tenants.push({
      id,
      boothNumber: num,
      tenantName: name,
      category: mapBusinessCategorySlug(item.businessCategory),
    });
  }

  return {
    activeDay,
    tenants,
  };
}

/**
 * Mengambil daftar produk/menu aktif milik 1 tenant spesifik dari Cashflow.
 */
export async function fetchTenantProductsFromCashflow(
  tenantId: string,
): Promise<TenantMenuItem[]> {
  if (!isValidTenantUuid(tenantId)) {
    throw new CashflowApiError("ID tenant tidak valid.", 400);
  }

  const raw = await fetchFromCashflow<CashflowExternalProductsResponseRaw>(
    `/api/external/tenants/${encodeURIComponent(tenantId)}/products`,
  );

  const rawProducts = Array.isArray(raw?.products)
    ? (raw.products as CashflowExternalProductRaw[])
    : [];

  const items: TenantMenuItem[] = [];

  for (const prod of rawProducts) {
    if (!prod || typeof prod !== "object") continue;

    // Hanya tampilkan produk yang active === true
    if (prod.active !== true) continue;

    const id = typeof prod.id === "string" ? prod.id.trim() : "";
    const name = typeof prod.name === "string" ? prod.name.trim() : "";
    if (!id || !name) continue;

    const numericPrice =
      typeof prod.price === "number"
        ? prod.price
        : typeof prod.price === "string"
          ? Number(prod.price)
          : 0;
    const price = Number.isFinite(numericPrice) ? numericPrice : 0;

    const description =
      typeof prod.description === "string" && prod.description.trim().length > 0
        ? prod.description.trim()
        : undefined;

    const stock =
      typeof prod.stock === "number" && Number.isFinite(prod.stock)
        ? prod.stock
        : null;

    items.push({
      id,
      name,
      price,
      description,
      stock,
      isOutOfStock: stock !== null && stock <= 0,
    });
  }

  return items;
}
