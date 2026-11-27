import { Container } from "@/components/layout/container";

type PageLoadingSkeletonProps = {
  variant?: "hero" | "content" | "gallery" | "team" | "form" | "map" | "registration";
};

function Block({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`shimmer-placeholder rounded-lg bg-[#f3e9d8] ${className}`} />;
}

export function PageLoadingSkeleton({ variant = "content" }: PageLoadingSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Memuat halaman"
      aria-busy="true"
      className="min-h-[60vh] overflow-hidden bg-[#fff9f0] py-10 text-[#30302f] sm:py-14"
    >
      <Container className="space-y-8">
        {variant === "hero" && (
          <>
            <div className="grid items-center gap-8 py-8 md:grid-cols-2 md:py-14">
              <div className="space-y-5">
                <Block className="h-10 w-3/4 sm:h-14" />
                <Block className="h-5 w-full" />
                <Block className="h-5 w-5/6" />
                <Block className="h-12 w-40 rounded-xl" />
              </div>
              <Block className="aspect-[4/3] w-full rounded-3xl" />
            </div>
            <Block className="h-36 w-full rounded-2xl" />
          </>
        )}

        {variant === "content" && (
          <>
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Block className="mx-auto h-10 w-2/3 sm:h-12" />
              <Block className="mx-auto h-4 w-full max-w-2xl" />
              <Block className="mx-auto h-4 w-4/5 max-w-xl" />
            </div>
            <Block className="aspect-[16/7] w-full rounded-2xl" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Block className="h-36 rounded-2xl" />
              <Block className="h-36 rounded-2xl" />
            </div>
          </>
        )}

        {variant === "gallery" && (
          <>
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <Block className="mx-auto h-10 w-2/3" />
              <Block className="mx-auto h-4 w-full" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {["a", "b", "c", "d", "e", "f"].map((key, index) => (
                <Block key={key} className={`aspect-[4/3] rounded-xl ${index === 0 ? "col-span-2 row-span-2 aspect-square sm:col-span-1" : ""}`} />
              ))}
            </div>
          </>
        )}

        {variant === "team" && (
          <>
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <Block className="mx-auto h-10 w-2/3" />
              <Block className="mx-auto h-4 w-full" />
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {["a", "b", "c", "d", "e", "f", "g", "h"].map((key) => (
                <div key={key} className="rounded-2xl border border-[#e9dcc3] bg-[#fffdf8] p-3 sm:p-4">
                  <Block className="aspect-[4/5] w-full rounded-xl" />
                  <Block className="mx-auto mt-4 h-4 w-3/4" />
                  <Block className="mx-auto mt-2 h-3 w-1/2" />
                </div>
              ))}
            </div>
          </>
        )}

        {variant === "form" && (
          <div className="mx-auto w-full max-w-2xl space-y-6 rounded-3xl border border-[#e9dcc3] bg-[#fffdf8] p-6 sm:p-10">
            <Block className="h-10 w-2/3" />
            <Block className="h-4 w-full" />
            <Block className="h-12 w-full rounded-xl" />
            <Block className="h-12 w-full rounded-xl" />
            <Block className="h-12 w-40 rounded-xl" />
          </div>
        )}

        {variant === "map" && (
          <>
            <div className="mx-auto max-w-2xl space-y-4 text-center">
              <Block className="mx-auto h-10 w-2/3" />
              <Block className="mx-auto h-4 w-full" />
            </div>
            <Block className="h-12 w-full rounded-xl" />
            <Block className="aspect-[16/9] w-full rounded-2xl sm:aspect-[2/1]" />
          </>
        )}

        {variant === "registration" && (
          <>
            <Block className="mx-auto h-10 w-2/3 max-w-xl" />
            <div className="grid items-start gap-6 md:grid-cols-2">
              <Block className="aspect-[4/3] w-full rounded-2xl" />
              <div className="space-y-4 rounded-2xl border border-[#e9dcc3] bg-[#fffdf8] p-6">
                <Block className="h-8 w-3/4" />
                <Block className="h-4 w-full" />
                <Block className="h-12 w-full rounded-xl" />
                <Block className="h-12 w-full rounded-xl" />
                <Block className="h-12 w-40 rounded-xl" />
              </div>
            </div>
          </>
        )}
      </Container>
    </div>
  );
}
