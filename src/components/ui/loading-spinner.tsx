type LoadingSpinnerSize = "sm" | "md" | "lg";

const SIZE_CLASSES: Record<LoadingSpinnerSize, string> = {
  sm: "h-5 w-5 border-2",
  md: "h-9 w-9 border-[3px]",
  lg: "h-12 w-12 border-4",
};

/**
 * Spinner bulat berkontras tinggi (navy di atas krem) agar tetap terlihat
 * jelas di layar HP saat pengunjung berada di area terang.
 */
export function LoadingSpinner({
  size = "md",
  className = "",
}: {
  size?: LoadingSpinnerSize;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 animate-spin rounded-full border-[#E6D6BC] border-t-[#1F3654] motion-reduce:animate-none ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}

/**
 * Spinner bulat di tengah area + keterangan singkat proses yang sedang berjalan.
 */
export function CenteredLoader({
  label,
  size = "md",
  className = "",
}: {
  label: string;
  size?: LoadingSpinnerSize;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-center ${className}`}
    >
      <LoadingSpinner size={size} />
      <p className="text-xs font-semibold text-[#4D463E]">{label}</p>
    </div>
  );
}
