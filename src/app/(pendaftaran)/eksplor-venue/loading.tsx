import { CenteredLoader } from "@/components/ui/loading-spinner";

export default function EksplorVenueLoading() {
  return (
    <main className="flex h-dvh w-screen items-center justify-center bg-[#FFF9F0]">
      <CenteredLoader label="Memuat denah venue..." size="lg" />
    </main>
  );
}
