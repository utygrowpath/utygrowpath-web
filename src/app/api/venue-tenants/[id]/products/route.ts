import {
  CashflowApiError,
  fetchTenantProductsFromCashflow,
} from "@/lib/cashflow-api";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const products = await fetchTenantProductsFromCashflow(id);
    return Response.json(
      { products },
      {
        headers: {
          "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30",
        },
      },
    );
  } catch (error) {
    if (error instanceof CashflowApiError) {
      return Response.json(
        { message: error.message },
        { status: error.status },
      );
    }

    console.error(
      `[GET /api/venue-tenants/${id}/products] Unexpected error:`,
      error,
    );
    return Response.json(
      { message: "Gagal memuat daftar produk tenant." },
      { status: 500 },
    );
  }
}
