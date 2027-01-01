"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import { CenteredLoader, LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  getVenueMapConfig,
  VENUE_MAP_HEIGHT,
  VENUE_MAP_WIDTH,
  type VenueDay,
  type VenueSpot,
  type VenueZoneCategory,
} from "@/data/venue-map";
import {
  fetchVenueTenantProducts,
  fetchVenueTenants,
  formatRupiah,
  getTenantEmptyItemsText,
  getTenantItemListHeading,
  getTenantItemsLoadingText,
  type TenantMenuItem,
  type VenueTenant,
} from "@/lib/venue-tenant-service";

type FetchStatus = "loading" | "ready" | "empty" | "error";
type TenantProductEntry = {
  status: "ready" | "error";
  items: TenantMenuItem[];
  error: string | null;
};

const MIN_SCALE = 1;
const MAX_SCALE = 5.5;

const clampScale = (val: number) => Math.min(Math.max(val, MIN_SCALE), MAX_SCALE);

/**
 * Layer 1 (Statis & Memoized): Gambar vektor peta utama dipisahkan dari SVG interaktif
 * agar klik booth, filter, maupun buka/tutup Bottom Sheet tidak pernah memicu repaint peta.
 */
const VenueStaticBaseMap = memo(function VenueStaticBaseMap({
  svgPath,
  isLoaded,
  onLoaded,
}: {
  svgPath: string;
  isLoaded: boolean;
  onLoaded: (src: string) => void;
}) {
  return (
    <Image
      src={svgPath}
      alt="Denah Interaktif UTY Growpath Expo Season 4"
      fill
      unoptimized
      priority
      sizes="100vw"
      draggable={false}
      onLoad={() => onLoaded(svgPath)}
      onError={() => onLoaded(svgPath)}
      className={`pointer-events-none select-none object-contain transition-opacity duration-300 motion-reduce:transition-none ${
        isLoaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
});

/**
 * Ikon tombol Kembali: berubah menjadi spinner saat navigasi masih diproses.
 * Harus dirender di dalam <Link> agar useLinkStatus membaca status pending.
 */
function BackLinkIcon() {
  const { pending } = useLinkStatus();
  if (pending) {
    return <LoadingSpinner size="sm" />;
  }
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

/**
 * Layer 2 (Memoized + Event Delegation): Hanya berisi hitbox transparan & highlight aktif.
 */
const VenueSpotsOverlay = memo(function VenueSpotsOverlay({
  spots,
  spotById,
  tenantByBooth,
  activeCategory,
  selectedSpotId,
  onSelectSpot,
}: {
  spots: VenueSpot[];
  spotById: Map<string, VenueSpot>;
  tenantByBooth: Map<number, VenueTenant>;
  activeCategory: VenueZoneCategory | "all";
  selectedSpotId: string | null;
  onSelectSpot: (spot: VenueSpot) => void;
}) {
  const handleSvgClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const target = (e.target as Element | null)?.closest("[data-spot-id]");
      const id = target?.getAttribute("data-spot-id");
      if (!id) return;
      const spot = spotById.get(id);
      if (spot) onSelectSpot(spot);
    },
    [spotById, onSelectSpot],
  );

  const handleSvgKeyDown = useCallback(
    (e: React.KeyboardEvent<SVGSVGElement>) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = (e.target as Element | null)?.closest("[data-spot-id]");
      const id = target?.getAttribute("data-spot-id");
      if (!id) return;
      const spot = spotById.get(id);
      if (spot) {
        e.preventDefault();
        onSelectSpot(spot);
      }
    },
    [spotById, onSelectSpot],
  );

  return (
    <svg
      viewBox={`0 0 ${VENUE_MAP_WIDTH} ${VENUE_MAP_HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      onClick={handleSvgClick}
      onKeyDown={handleSvgKeyDown}
      className="absolute inset-0 h-full w-full"
    >
      {spots.map((spot) => {
        const isSelected = selectedSpotId === spot.id;
        const isFilteredOut =
          activeCategory !== "all" && spot.category !== activeCategory;
        const isHighlightedCategory =
          activeCategory !== "all" && spot.category === activeCategory;
        const tenant =
          spot.isKwuTenant && spot.boothNumber !== undefined
            ? tenantByBooth.get(spot.boothNumber)
            : undefined;

        const ariaLabel = tenant
          ? `${spot.title}, ${tenant.tenantName}${tenant.category?.trim() ? `, ${tenant.category}` : ""}`
          : spot.title;

        return (
          <g
            key={spot.id}
            data-spot-id={spot.id}
            role="button"
            tabIndex={0}
            aria-label={ariaLabel}
            className="cursor-pointer focus:outline-none"
          >
            {isFilteredOut && (
              <rect
                x={spot.x - 2}
                y={spot.y - 2}
                width={spot.w + 4}
                height={spot.h + 4}
                rx={spot.rx ?? 14}
                fill="rgba(255, 249, 240, 0.78)"
              />
            )}

            {isHighlightedCategory && !isSelected && (
              <rect
                x={spot.x - 4}
                y={spot.y - 4}
                width={spot.w + 8}
                height={spot.h + 8}
                rx={(spot.rx ?? 14) + 3}
                fill="rgba(255, 255, 255, 0.14)"
                stroke="#1F3654"
                strokeWidth="8"
              />
            )}

            {isSelected && (
              <>
                <rect
                  x={spot.x - 10}
                  y={spot.y - 10}
                  width={spot.w + 20}
                  height={spot.h + 20}
                  rx={(spot.rx ?? 14) + 6}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="14"
                />
                <rect
                  x={spot.x - 10}
                  y={spot.y - 10}
                  width={spot.w + 20}
                  height={spot.h + 20}
                  rx={(spot.rx ?? 14) + 6}
                  fill="rgba(31, 54, 84, 0.12)"
                  stroke="#1F3654"
                  strokeWidth="9"
                />
              </>
            )}

            <rect
              x={spot.x}
              y={spot.y}
              width={spot.w}
              height={spot.h}
              rx={spot.rx ?? 14}
              fill="transparent"
            />
          </g>
        );
      })}
    </svg>
  );
});

export function VenueMapExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const transformRef = useRef({ scale: 1, x: 0, y: 0 });

  // Hari aktif dikendalikan penuh dari response API (sisi admin)
  const [activeDay, setActiveDay] = useState<VenueDay>(1);

  // Tenant fetch states (fetch daftar seluruh tenant di awal)
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>("loading");
  const [tenants, setTenants] = useState<VenueTenant[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  // Cache & state produk per-tenant (diambil saat booth diklik, tersimpan selama sesi)
  const [productsByTenant, setProductsByTenant] = useState<
    Record<string, TenantProductEntry>
  >({});

  // State dragging hanya untuk kursor di desktop; transform pan/zoom dijalankan langsung via DOM ref (0 re-render)
  const [isDragging, setIsDragging] = useState(false);

  // Menyimpan src gambar denah yang sudah selesai dimuat (spinner tampil selama belum cocok)
  const [loadedMapSrc, setLoadedMapSrc] = useState<string | null>(null);
  const handleMapLoaded = useCallback((src: string) => {
    setLoadedMapSrc(src);
  }, []);

  // Interactive UI states
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<VenueZoneCategory | "all">("all");
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const [isTrayExpanded, setIsTrayExpanded] = useState(true);

  // Pointer gesture refs
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStartRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const pinchStartRef = useRef<{
    dist: number;
    scale: number;
    midX: number;
    midY: number;
    tx: number;
    ty: number;
  } | null>(null);
  const didDragRef = useRef(false);

  const mapConfig = useMemo(() => getVenueMapConfig(activeDay), [activeDay]);
  const isMapLoaded = loadedMapSrc === mapConfig.svgPath;

  // Fetch seluruh data tenant sekaligus saat halaman dibuka
  useEffect(() => {
    const controller = new AbortController();

    async function loadAllTenants() {
      setFetchStatus("loading");
      setErrorMessage(null);

      try {
        const payload = await fetchVenueTenants({
          signal: controller.signal,
          bypassCache: retryTick > 0,
        });

        if (controller.signal.aborted) return;

        setActiveDay(payload.activeDay);
        setTenants(payload.tenants);
        setFetchStatus(payload.tenants.length > 0 ? "ready" : "empty");
      } catch (err) {
        if (controller.signal.aborted) return;
        setTenants([]);
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Terjadi kendala saat memuat data tenant.",
        );
        setFetchStatus("error");
      }
    }

    void loadAllTenants();

    return () => {
      controller.abort();
    };
  }, [retryTick]);

  const handleRetryFetch = useCallback(() => {
    setFetchStatus("loading");
    setRetryTick((prev) => prev + 1);
  }, []);

  // Index tenant berdasarkan nomor booth untuk lookup instan O(1)
  const tenantByBooth = useMemo(() => {
    const map = new Map<number, VenueTenant>();
    for (const tenant of tenants) {
      map.set(tenant.boothNumber, tenant);
    }
    return map;
  }, [tenants]);

  const spotById = useMemo(() => {
    const map = new Map<string, VenueSpot>();
    for (const spot of mapConfig.spots) {
      map.set(spot.id, spot);
    }
    return map;
  }, [mapConfig.spots]);

  const selectedSpot = useMemo(
    () => (selectedSpotId ? spotById.get(selectedSpotId) ?? null : null),
    [spotById, selectedSpotId],
  );

  const selectedTenant = useMemo(() => {
    if (!selectedSpot?.isKwuTenant || selectedSpot.boothNumber === undefined) {
      return null;
    }
    return tenantByBooth.get(selectedSpot.boothNumber) ?? null;
  }, [selectedSpot, tenantByBooth]);

  const selectedTenantId = selectedTenant?.id ?? null;
  const currentProductEntry = selectedTenantId
    ? productsByTenant[selectedTenantId]
    : undefined;
  const isSelectedTenantCached = Boolean(currentProductEntry);
  const productsStatus: "loading" | "ready" | "error" = currentProductEntry
    ? currentProductEntry.status
    : "loading";
  const selectedProducts = currentProductEntry?.items ?? [];
  const productsError = currentProductEntry?.error ?? null;

  // Fetch produk milik tenant yang sedang diklik bila belum ada di cache sesi
  useEffect(() => {
    if (!selectedTenantId || isSelectedTenantCached) {
      return;
    }

    const controller = new AbortController();
    const targetTenantId = selectedTenantId;

    async function loadTenantProducts() {
      try {
        const items = await fetchVenueTenantProducts(targetTenantId, {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        setProductsByTenant((prev) => ({
          ...prev,
          [targetTenantId]: { status: "ready", items, error: null },
        }));
      } catch (err) {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : "Gagal memuat daftar produk tenant.";
        setProductsByTenant((prev) => ({
          ...prev,
          [targetTenantId]: { status: "error", items: [], error: message },
        }));
      }
    }

    void loadTenantProducts();

    return () => {
      controller.abort();
    };
  }, [selectedTenantId, isSelectedTenantCached]);

  const handleRetryProductsFetch = useCallback(() => {
    if (!selectedTenantId) return;
    setProductsByTenant((prev) => {
      const next = { ...prev };
      delete next[selectedTenantId];
      return next;
    });
  }, [selectedTenantId]);

  // Tutup Bottom Sheet atau dropdown search dengan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedSpotId) {
          setSelectedSpotId(null);
        } else if (isSearchOpen) {
          setIsSearchOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedSpotId, isSearchOpen]);

  const applyStageTransform = useCallback(
    (next: { scale: number; x: number; y: number }, animate: boolean) => {
      transformRef.current = next;
      const el = stageRef.current;
      if (!el) return;
      el.style.transition = animate
        ? "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)"
        : "none";
      el.style.transform = `translate3d(${next.x}px, ${next.y}px, 0) scale(${next.scale})`;
    },
    [],
  );

  const zoomAtPoint = useCallback(
    (delta: number, cx: number, cy: number, animate = true) => {
      const prev = transformRef.current;
      const nextScale = clampScale(prev.scale + delta);
      if (nextScale === prev.scale) return;
      const ratio = nextScale / prev.scale;
      applyStageTransform(
        {
          scale: nextScale,
          x: cx - (cx - prev.x) * ratio,
          y: cy - (cy - prev.y) * ratio,
        },
        animate,
      );
    },
    [applyStageTransform],
  );

  const zoomFromCenter = useCallback(
    (delta: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      zoomAtPoint(delta, stage.offsetWidth / 2, stage.offsetHeight / 2, true);
    },
    [zoomAtPoint],
  );

  const focusToCoordinate = useCallback(
    (targetX: number, targetY: number, targetScale = 2.6) => {
      const stage = stageRef.current;
      if (!stage) return;

      const stageW = stage.offsetWidth;
      const stageH = stage.offsetHeight;
      const baseScale = Math.min(
        stageW / VENUE_MAP_WIDTH,
        stageH / VENUE_MAP_HEIGHT,
      );
      const offsetX = (stageW - VENUE_MAP_WIDTH * baseScale) / 2;
      const offsetY = (stageH - VENUE_MAP_HEIGHT * baseScale) / 2;

      const pxX = offsetX + targetX * baseScale;
      const pxY = offsetY + targetY * baseScale;

      const clamped = clampScale(targetScale);
      applyStageTransform(
        {
          scale: clamped,
          x: stageW / 2 - pxX * clamped,
          y: stageH / 2 - pxY * clamped,
        },
        true,
      );
    },
    [applyStageTransform],
  );

  const flyToSpot = useCallback(
    (spot: VenueSpot) => {
      const targetScale = spot.w < 200 ? 2.8 : 2.0;
      focusToCoordinate(spot.x + spot.w / 2, spot.y + spot.h / 2, targetScale);
    },
    [focusToCoordinate],
  );

  const resetToOverview = useCallback(() => {
    setSelectedSpotId(null);
    applyStageTransform({ scale: 1, x: 0, y: 0 }, true);
  }, [applyStageTransform]);

  // Pencarian lintas zona denah, nomor booth, nama tenant, kategori, dan nama menu
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    return mapConfig.spots
      .map((spot) => {
        const tenant =
          spot.isKwuTenant && spot.boothNumber !== undefined
            ? tenantByBooth.get(spot.boothNumber)
            : undefined;

        const spotMatch =
          spot.label.toLowerCase().includes(q) ||
          spot.title.toLowerCase().includes(q) ||
          spot.description.toLowerCase().includes(q);

        const tenantCategory = tenant?.category?.trim() ?? "";
        const tenantMatch = tenant
          ? tenant.tenantName.toLowerCase().includes(q) ||
            tenantCategory.toLowerCase().includes(q)
          : false;

        if (!spotMatch && !tenantMatch) return null;
        return { spot, tenant };
      })
      .filter((item): item is { spot: VenueSpot; tenant: VenueTenant | undefined } => item !== null)
      .slice(0, 8);
  }, [mapConfig.spots, searchQuery, tenantByBooth]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    didDragRef.current = false;

    const current = transformRef.current;
    if (pointersRef.current.size === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        tx: current.x,
        ty: current.y,
      };
    } else if (pointersRef.current.size === 2) {
      const container = containerRef.current;
      const stage = stageRef.current;
      const rect = container?.getBoundingClientRect();
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const midX =
        (pts[0].x + pts[1].x) / 2 - (rect?.left ?? 0) - (stage?.offsetLeft ?? 0);
      const midY =
        (pts[0].y + pts[1].y) / 2 - (rect?.top ?? 0) - (stage?.offsetTop ?? 0);

      pinchStartRef.current = {
        dist,
        scale: current.scale,
        midX,
        midY,
        tx: current.x,
        ty: current.y,
      };
      dragStartRef.current = null;
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const ratio = dist / Math.max(pinchStartRef.current.dist, 1);
      const nextScale = clampScale(pinchStartRef.current.scale * ratio);
      const scaleChange = nextScale / pinchStartRef.current.scale;

      applyStageTransform(
        {
          scale: nextScale,
          x:
            pinchStartRef.current.midX -
            (pinchStartRef.current.midX - pinchStartRef.current.tx) *
              scaleChange,
          y:
            pinchStartRef.current.midY -
            (pinchStartRef.current.midY - pinchStartRef.current.ty) *
              scaleChange,
        },
        false,
      );
      didDragRef.current = true;
    } else if (pointersRef.current.size === 1 && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        didDragRef.current = true;
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      }
      if (didDragRef.current) {
        applyStageTransform(
          {
            scale: transformRef.current.scale,
            x: dragStartRef.current.tx + dx,
            y: dragStartRef.current.ty + dy,
          },
          false,
        );
      }
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      setIsDragging(false);
      dragStartRef.current = null;
    }
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;
    const rect = container.getBoundingClientRect();
    const cx = e.clientX - rect.left - stage.offsetLeft;
    const cy = e.clientY - rect.top - stage.offsetTop;
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    zoomAtPoint(delta, cx, cy, false);
  };

  // Klik langsung pada booth di peta: langsung buka Bottom Sheet secara instan tanpa memaksa zoom ulang peta di belakang modal
  const handleSpotSelect = useCallback((spot: VenueSpot) => {
    if (didDragRef.current) return;
    setSelectedSpotId(spot.id);
    setIsSearchOpen(false);
  }, []);

  // Pilih dari hasil pencarian: buka Bottom Sheet + arahkan kamera ke booth yang dicari
  const handleSelectSearchResult = useCallback(
    (spot: VenueSpot) => {
      setSelectedSpotId(spot.id);
      setIsSearchOpen(false);
      setSearchQuery("");
      requestAnimationFrame(() => {
        flyToSpot(spot);
      });
    },
    [flyToSpot],
  );

  return (
    <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-[#FFF9F0] text-[#2B2927]">
      {/* ================= AREA ATAS: HEADER PENCARIAN + PETA SVG INTERAKTIF ================= */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Top Floating Controls: Search + Temporary Preview Switcher */}
        <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="pointer-events-auto mx-auto flex w-full max-w-xl flex-col gap-1.5">
            {/* Search Bar */}
            <div className="flex items-center gap-2 rounded-2xl border border-[#E6D6BC] bg-white px-2.5 py-1.5 shadow-sm">
              <Link
                href="/peserta"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF2E4] text-[#5C4524] transition hover:bg-[#EFE0C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4869]"
                title="Kembali ke Dashboard Peserta"
                aria-label="Kembali ke Dashboard Peserta"
              >
                <BackLinkIcon />
              </Link>

              <div className="relative flex-1 min-w-0">
                <label htmlFor="venue-search" className="sr-only">
                  Cari booth yang ingin dikunjungi...
                </label>
                <input
                  id="venue-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  placeholder="Cari booth yang ingin dikunjungi..."
                  className="h-11 w-full bg-transparent pr-8 text-sm font-medium text-[#2B2927] placeholder:text-[#7D756B] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setIsSearchOpen(false);
                    }}
                    className="absolute right-0 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-sm font-bold text-[#6E675F] hover:bg-[#F5ECE0] focus-visible:outline-2 focus-visible:outline-[#2B4869]"
                    aria-label="Hapus pencarian"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Search Dropdown Results */}
            {isSearchOpen && searchQuery.trim().length > 0 && (
              <div className="w-full rounded-2xl border border-[#E6D6BC] bg-white p-2 shadow-lg">
                {searchResults.length > 0 ? (
                  <ul className="max-h-56 space-y-1 overflow-y-auto">
                    {searchResults.map(({ spot, tenant }) => (
                      <li key={spot.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectSearchResult(spot)}
                          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-[#FAF2E4] focus-visible:outline-2 focus-visible:outline-[#2B4869]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="h-3 w-3 shrink-0 rounded-sm"
                              style={{ backgroundColor: spot.color }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#1F3654]">
                                {tenant
                                  ? `${spot.title}: ${tenant.tenantName}`
                                  : spot.title}
                              </p>
                              <p className="truncate text-[11px] text-[#665F57]">
                                {tenant
                                  ? tenant.category?.trim() || "Belum dikategorikan"
                                  : spot.description}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-lg bg-[#F4E9D8] px-2 py-1 text-[11px] font-bold text-[#6B4423]">
                            Lihat
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-3 text-center text-xs text-[#665F57]">
                    Tidak ditemukan hasil untuk &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            )}

            {/* Banner Status Global (Loading / Empty / Error) yang informatif */}
            {fetchStatus === "loading" && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 rounded-xl border border-[#E6D6BC] bg-white px-3 py-2 text-xs font-medium text-[#4D463E] shadow-xs"
              >
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#D2B892] border-t-[#1F3654]" />
                <span>Memuat data tenant...</span>
              </div>
            )}

            {fetchStatus === "empty" && (
              <div
                role="status"
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E8CF9D] bg-[#FFF8E7] px-3 py-2 text-xs text-[#6B4E16]"
              >
                <span>
                  Data tenant belum tersedia. Denah tetap dapat dijelajahi.
                </span>
                <button
                  type="button"
                  onClick={handleRetryFetch}
                  className="shrink-0 cursor-pointer rounded-lg bg-[#6B4E16] px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  Muat Ulang
                </button>
              </div>
            )}

            {fetchStatus === "error" && (
              <div
                role="alert"
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E7B5B5] bg-[#FEF2F2] px-3 py-2 text-xs text-[#8C2323]"
              >
                <span className="line-clamp-2">
                  {errorMessage ?? "Gagal memuat data tenant."}
                </span>
                <button
                  type="button"
                  onClick={handleRetryFetch}
                  className="min-h-[34px] shrink-0 cursor-pointer rounded-lg bg-[#B42323] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#911B1B]"
                >
                  Coba Lagi
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Interactive SVG Canvas */}
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={onWheel}
          className={`relative h-full w-full select-none touch-none pt-16 sm:pt-20 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div
            ref={stageRef}
            style={{
              transform: "translate3d(0px, 0px, 0) scale(1)",
              transformOrigin: "0 0",
            }}
            className="relative h-full w-full"
          >
            <VenueStaticBaseMap
              svgPath={mapConfig.svgPath}
              isLoaded={isMapLoaded}
              onLoaded={handleMapLoaded}
            />
            {!isMapLoaded && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                <CenteredLoader
                  label="Memuat denah venue..."
                  size="lg"
                  className="rounded-2xl border border-[#E6D6BC] bg-[#FFF9F0]/95 px-5 py-4"
                />
              </div>
            )}
            <VenueSpotsOverlay
              spots={mapConfig.spots}
              spotById={spotById}
              tenantByBooth={tenantByBooth}
              activeCategory={activeCategory}
              selectedSpotId={selectedSpotId}
              onSelectSpot={handleSpotSelect}
            />
          </div>
        </div>

        {/* Kontrol Zoom & Reset (di luar canvas pointer-capture agar klik selalu responsif) */}
        <div className="absolute bottom-3 right-3 z-30 flex flex-col gap-1.5 sm:bottom-4 sm:right-5">
          <button
            type="button"
            onClick={() => zoomFromCenter(0.75)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E6D6BC] bg-white text-lg font-bold text-[#1F3654] shadow-sm transition hover:bg-[#FAF2E4] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#1F3654]"
            aria-label="Perbesar peta"
            title="Perbesar peta"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => zoomFromCenter(-0.75)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E6D6BC] bg-white text-lg font-bold text-[#1F3654] shadow-sm transition hover:bg-[#FAF2E4] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#1F3654]"
            aria-label="Perkecil peta"
            title="Perkecil peta"
          >
            −
          </button>
          <button
            type="button"
            onClick={resetToOverview}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E6D6BC] bg-white text-[#8D493A] shadow-sm transition hover:bg-[#FAF2E4] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#1F3654]"
            aria-label="Reset tampilan peta"
            title="Reset tampilan peta"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2v3m0 14v3m10-10h-3M5 12H2"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* ================= PANEL BAWAH: FILTER AREA & PENJELASAN WARNA ================= */}
      <section
        aria-label="Filter area dan penjelasan warna denah"
        className="relative z-20 flex shrink-0 flex-col rounded-t-3xl border-t border-[#E6D6BC] bg-white shadow-[0_-4px_20px_rgba(31,54,84,0.06)]"
      >
        {/* Header Bar + Toggle Expand/Collapse untuk kenyamanan layar HP */}
        <div className="flex items-center justify-between gap-2 px-4 pt-2.5 pb-2 sm:px-6">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-extrabold text-[#1F3654]">
              Eksplor Venue Acara
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsTrayExpanded((prev) => !prev)}
            className="flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold text-[#5C4524] transition hover:bg-[#FAF2E4] focus-visible:outline-2 focus-visible:outline-[#1F3654]"
            aria-expanded={isTrayExpanded}
          >
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${
                isTrayExpanded ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>

        {/* Filter Area Chips (selalu mudah dijangkau) */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto px-4 pb-3 sm:px-6"
          style={{ scrollbarWidth: "none" }}
        >
          {mapConfig.categoryFilters.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-[#1F3654] ${
                  active
                    ? "border-[#1F3654] bg-[#1F3654] text-white"
                    : "border-[#E9DAC3] bg-[#FFFBF4] text-[#4C3D28] hover:bg-[#F5EBD9]"
                }`}
              >
                {cat.color && (
                  <span
                    className="flex h-2.5 w-2.5 shrink-0 overflow-hidden rounded-xs border border-white/60"
                    aria-hidden="true"
                  >
                    {cat.secondaryColor ? (
                      <>
                        <span
                          className="h-full w-1/2"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span
                          className="h-full w-1/2"
                          style={{ backgroundColor: cat.secondaryColor }}
                        />
                      </>
                    ) : (
                      <span
                        className="h-full w-full"
                        style={{ backgroundColor: cat.color }}
                      />
                    )}
                  </span>
                )}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Penjelasan Warna (Legenda) */}
        {isTrayExpanded && (
          <div className="max-h-[28dvh] overflow-y-auto border-t border-[#F2E6D3] px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:max-h-[25dvh] sm:px-6">
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-[#7A5930]">
              Penjelasan Warna
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {mapConfig.colourKeyItems.map((item) => {
                const isActive = activeCategory === item.category;
                return (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() =>
                      setActiveCategory((prev) =>
                        prev === item.category ? "all" : item.category,
                      )
                    }
                    className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-[#1F3654] ${
                      isActive
                        ? "border-[#1F3654] bg-[#F4F7FA]"
                        : "border-[#EFE3CF] bg-[#FFFDF9] hover:border-[#D5BC94] hover:bg-[#FAF2E4]"
                    }`}
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 overflow-hidden rounded-md border border-black/10"
                      aria-hidden="true"
                    >
                      <span
                        className="h-full w-1/2"
                        style={{ backgroundColor: item.secondaryColor ?? item.color }}
                      />
                      <span
                        className="h-full w-1/2"
                        style={{ backgroundColor: item.color }}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#1F3654]">
                        {item.label}
                      </p>
                      <p className="truncate text-[11px] text-[#665F57]">
                        {item.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ================= BOTTOM SHEET DETAIL BOOTH / AREA (MOBILE-FIRST) ================= */}
      {selectedSpot && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 transition-opacity"
          onClick={() => setSelectedSpotId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bottom-sheet-title"
        >
          <div
            className="flex max-h-[82dvh] w-full max-w-lg flex-col rounded-t-3xl border-t border-[#E6D6BC] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle Visual */}
            <div className="flex justify-center pt-3 pb-1">
              <span className="h-1.5 w-11 rounded-full bg-[#DFD2BE]" aria-hidden="true" />
            </div>

            {/* Header Bottom Sheet */}
            <div className="flex items-center justify-between gap-3 border-b border-[#F2E6D3] px-5 pt-2 pb-3.5">
              <h2
                id="bottom-sheet-title"
                className="min-w-0 truncate text-base font-extrabold text-[#1F3654]"
              >
                {selectedSpot.title}
              </h2>

              <button
                type="button"
                onClick={() => setSelectedSpotId(null)}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#FAF2E4] text-sm font-bold text-[#5C4524] transition hover:bg-[#EFE0C7] focus-visible:outline-2 focus-visible:outline-[#1F3654]"
                aria-label="Tutup detail booth"
              >
                ✕
              </button>
            </div>

            {/* Body Bottom Sheet (Scrollable) */}
            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {selectedSpot.isKwuTenant ? (
                /* ========== DETAIL BOOTH TENANT KWU (1-79 / 1-77) ========== */
                <>
                  {fetchStatus === "loading" && (
                    <CenteredLoader
                      label="Memuat detail tenant..."
                      className="min-h-[180px]"
                    />
                  )}

                  {fetchStatus === "error" && (
                    <div className="rounded-2xl border border-[#E7B5B5] bg-[#FEF2F2] p-4 text-center">
                      <p className="text-sm font-bold text-[#8C2323]">
                        Gagal Memuat Data Tenant
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#7F2D2D]">
                        {errorMessage ??
                          "Terjadi kendala saat mengambil data tenant. Silakan coba lagi."}
                      </p>
                      <button
                        type="button"
                        onClick={handleRetryFetch}
                        className="mt-3 min-h-[44px] cursor-pointer rounded-xl bg-[#B42323] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#911B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B42323]"
                      >
                        Coba Lagi
                      </button>
                    </div>
                  )}

                  {fetchStatus === "empty" && (
                    <div className="rounded-2xl border border-[#E8CF9D] bg-[#FFF9EB] p-4 text-center">
                      <p className="text-sm font-bold text-[#6B4E16]">
                        Data Tenant Belum Tersedia
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#7A5D24]">
                        Seluruh data tenant untuk hari ini belum tersedia dari server.
                      </p>
                      <button
                        type="button"
                        onClick={handleRetryFetch}
                        className="mt-3 min-h-[44px] cursor-pointer rounded-xl border border-[#D4B67B] bg-white px-4 py-2 text-xs font-bold text-[#6B4E16] transition hover:bg-[#FAF2E4]"
                      >
                        Muat Ulang Data
                      </button>
                    </div>
                  )}

                  {fetchStatus === "ready" && !selectedTenant && (
                    <div className="rounded-2xl border border-[#EFE3CF] bg-[#FFFBF4] p-4 text-center">
                      <p className="text-sm font-bold text-[#1F3654]">
                        Informasi Tenant Belum Terdaftar
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#665F57]">
                        Tenant pada {selectedSpot.title} tidak terdaftar di katalog. Silakan kunjungi booth secara langsung di lokasi.
                      </p>
                    </div>
                  )}

                  {fetchStatus === "ready" && selectedTenant && (
                    <div className="space-y-4">
                      {/* Nama & Kategori Tenant */}
                      <div className="rounded-2xl border border-[#EFE3CF] bg-[#FFFBF4] p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#7A5930]">
                          Nama Tenant
                        </p>
                        <h3 className="mt-0.5 text-base font-extrabold text-[#1F3654]">
                          {selectedTenant.tenantName}
                        </h3>

                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-semibold text-[#665F57]">
                            Kategori Usaha:
                          </span>
                          <span className="rounded-lg bg-[#EFE4D4] px-2.5 py-1 text-xs font-bold text-[#4C361A]">
                            {selectedTenant.category?.trim() || "Belum dikategorikan"}
                          </span>
                        </div>
                      </div>

                      {/* Daftar Menu / Produk / Layanan & Harga */}
                      <div>
                        <h4 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-[#7A5930]">
                          {getTenantItemListHeading(selectedTenant.category)}
                        </h4>

                        {productsStatus === "loading" && (
                          <CenteredLoader
                            label={getTenantItemsLoadingText(
                              selectedTenant.category,
                            )}
                            className="min-h-[140px] rounded-2xl border border-[#EFE3CF] bg-[#FFFBF4]"
                          />
                        )}

                        {productsStatus === "error" && (
                          <div className="rounded-xl border border-[#E7B5B5] bg-[#FEF2F2] p-3.5 text-center">
                            <p className="text-xs leading-relaxed text-[#7F2D2D]">
                              {productsError ??
                                "Gagal memuat daftar produk tenant."}
                            </p>
                            <button
                              type="button"
                              onClick={handleRetryProductsFetch}
                              className="mt-2.5 min-h-[38px] cursor-pointer rounded-lg bg-[#B42323] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#911B1B]"
                            >
                              Coba Lagi
                            </button>
                          </div>
                        )}

                        {productsStatus === "ready" &&
                          (selectedProducts.length > 0 ? (
                            <ul className="divide-y divide-[#F2E6D3] rounded-2xl border border-[#EFE3CF] bg-white">
                              {selectedProducts.map((menu) => (
                                <li
                                  key={menu.id}
                                  className="flex items-start justify-between gap-3 px-4 py-3"
                                >
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <p
                                        className={`text-sm font-semibold ${
                                          menu.isOutOfStock
                                            ? "text-[#7D756B]"
                                            : "text-[#2B2927]"
                                        }`}
                                      >
                                        {menu.name}
                                      </p>
                                      {menu.isOutOfStock && (
                                        <span className="rounded bg-[#FDE8E8] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9B1C1C]">
                                          Habis
                                        </span>
                                      )}
                                    </div>
                                    {menu.description && (
                                      <p className="mt-0.5 text-xs leading-relaxed text-[#665F57]">
                                        {menu.description}
                                      </p>
                                    )}
                                  </div>
                                  <span
                                    className={`shrink-0 pt-0.5 text-sm font-bold tabular-nums ${
                                      menu.isOutOfStock
                                        ? "text-[#8A8279]"
                                        : "text-[#1F3654]"
                                    }`}
                                  >
                                    {formatRupiah(menu.price)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="rounded-xl border border-[#EFE3CF] bg-[#FFFBF4] px-4 py-3 text-xs text-[#665F57]">
                              {getTenantEmptyItemsText(selectedTenant.category)}
                            </p>
                          ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* ========== DETAIL AREA LAINNYA (DESKRIPSI DENAH SAJA) ========== */
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#EFE3CF] bg-[#FFFBF4] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#7A5930]">
                      Deskripsi Area
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3E3A35]">
                      {selectedSpot.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
