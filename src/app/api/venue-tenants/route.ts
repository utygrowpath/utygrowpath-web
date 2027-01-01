import {
  CashflowApiError,
  fetchActiveVenueTenantsFromCashflow,
} from "@/lib/cashflow-api";

export async function GET() {
  try {
    const payload = await fetchActiveVenueTenantsFromCashflow();
    return Response.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30",
      },
    });
  } catch (error) {
    if (error instanceof CashflowApiError) {
      return Response.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error("[GET /api/venue-tenants] Unexpected error:", error);
    return Response.json(
      { message: "Gagal memuat daftar tenant." },
      { status: 500 },
    );
  }
}
