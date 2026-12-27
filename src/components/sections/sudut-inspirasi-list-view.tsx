"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { SmoothImage } from "@/components/ui/smooth-image";
import type { InspirationPost } from "@/types/content";
import { formatDate } from "@/lib/format-date";

interface SudutInspirasiListViewProps {
  posts: InspirationPost[];
}

const LIST_POSITION_KEY = "sudut-inspirasi-list-position";

function clearSavedListPosition() {
  try {
    sessionStorage.removeItem(LIST_POSITION_KEY);
  } catch {
    // Storage is optional; navigation must still work when it is blocked.
  }
}

export function SudutInspirasiListView({ posts }: SudutInspirasiListViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [restoreVersion, setRestoreVersion] = useState(0);
  const pendingRestore = useRef<{
    category: string;
    page: number;
    scrollY: number;
  } | null>(null);
  const itemsPerPage = 5;

  useEffect(() => {
    try {
      const savedPosition = sessionStorage.getItem(LIST_POSITION_KEY);
      if (!savedPosition) return;

      const position = JSON.parse(savedPosition) as {
        category?: unknown;
        page?: unknown;
        scrollY?: unknown;
      };

      if (
        typeof position.category !== "string" ||
        typeof position.page !== "number" ||
        !Number.isInteger(position.page) ||
        typeof position.scrollY !== "number" ||
        !Number.isFinite(position.scrollY)
      ) {
        clearSavedListPosition();
        return;
      }

      const frame = requestAnimationFrame(() => {
        pendingRestore.current = {
          category: position.category as string,
          page: position.page as number,
          scrollY: position.scrollY as number,
        };
        setSelectedCategory(position.category as string);
        setCurrentPage(position.page as number);
        setRestoreVersion((version) => version + 1);
      });
      return () => cancelAnimationFrame(frame);
    } catch {
      clearSavedListPosition();
    }
  }, []);

  useLayoutEffect(() => {
    const position = pendingRestore.current;
    if (!position) return;

    pendingRestore.current = null;
    window.scrollTo({ top: position.scrollY, behavior: "instant" });
    clearSavedListPosition();
  }, [selectedCategory, currentPage, restoreVersion]);

  const rememberListPosition = () => {
    try {
      sessionStorage.setItem(
        LIST_POSITION_KEY,
        JSON.stringify({
          category: selectedCategory,
          page: currentPage,
          scrollY: window.scrollY,
        }),
      );
    } catch {
      // Navigasi tetap berjalan jika storage browser tidak tersedia.
    }
  };

  // Urutkan terbaru dulu: S4 (2026) → S3 (2025) → S2 (2024)
  const orderedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const categoryGroups: Record<string, string[]> = {
    "Kuliner": ["Food & Beverage"],
    "Bisnis & Teknologi": [
      "Bisnis & Teknologi",
      "Teknologi & Bisnis",
      "Teknologi & Kreatif",
      "Sosial & Bisnis",
      "Digital & Gaming",
    ],
    "Jasa & Layanan": ["Jasa & Layanan"],
    "Eco & Green Living": ["Eco & Green Living"],
    "Kreatif & Desain": ["Kreatif & Desain"],
  };
  const categories = ["Semua", ...Object.keys(categoryGroups)];

  const filteredPosts =
    selectedCategory === "Semua"
      ? orderedPosts
      : orderedPosts.filter((p) =>
          categoryGroups[selectedCategory]?.includes(p.category ?? ""),
        );

  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Pills - Tampil di atas card artikel */}
      <div className="flex flex-col items-center gap-3">
        <p className="mb-3 text-md font-bold uppercase tracking-wider text-[#8d493a]">
          Kategori Inspirasi
        </p>
        <p className="mb-6 text-md text-justify sm:text-justify leading-relaxed ">
          {" "}
          Berisi tentang cerita-cerita inspiratif dalam membangun sebuah usaha
          di berbagai bidang. Mulai dari bidang Food & Bavarage, Kreatif Desain,
          Eco & Green Living, dan masih banyak lagi. Setiap cerita berisi
          pengenalan pelaku usaha, proses membangun usaha, tantangan yang
          dihadapi, hingga kiat keberhasilannya. Harapannya dari cerita-cerita
          inspiratif ini, bisa memotivasi teman-teman pembaca yang ingin
          membangun bisnis usaha dari nol. Jangan takut untuk gagal, karena
          bisnis yang baik adalah bisnis yang belajar dari kegagalan. Baca
          selengkapnya:
        </p>
        <div className="w-full overflow-x-auto overscroll-x-contain pb-2">
          <div className="flex w-max min-w-full flex-nowrap items-center justify-start gap-2 px-1 sm:justify-center sm:gap-2.5">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all sm:text-sm ${
                    isActive
                      ? "scale-105 bg-[#2b4869] text-white shadow-md shadow-[#2b4869]/25"
                      : "border border-[#eadbbd] bg-white text-[#625b54] hover:border-[#2b4869]/40 hover:bg-[#fffdfa]"
                  }`}
                >
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stories List */}
      <div className="space-y-8">
        {paginatedPosts.map((post) => (
          <article
            key={post.slug}
            data-reveal-on-view
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#eadbbd] bg-white shadow-[0_16px_40px_-24px_rgba(77,55,28,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4ad54] hover:shadow-[0_22px_45px_-20px_rgba(77,55,28,0.4)] md:flex-row"
          >
            {/* Story Thumbnail Poster – full edge-to-edge without padding */}
            <Link
              href={`/sudut-inspirasi/${post.slug}`}
              onClick={rememberListPosition}
              className="relative block w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-auto md:w-64 lg:w-72 md:self-stretch shrink-0 overflow-hidden bg-[#f8e9c9]/30 border-b border-[#eadbbd]/60 md:border-b-0 md:border-r"
            >
              <SmoothImage
                src={
                  post.image || "/images/2026/season4/dokumentasi/docum1.webp"
                }
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                alt={post.title}
                shellClassName="absolute inset-0"
                className="object-cover"
              />
            </Link>

            {/* Story Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-center p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-bold leading-snug tracking-tight text-[#2b4869] transition-colors group-hover:text-[#8d493a] sm:text-2xl">
                <Link href={`/sudut-inspirasi/${post.slug}`} onClick={rememberListPosition}>
                  {post.title}
                </Link>
              </h2>

              {/* Author & Date metadata */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#797169] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 text-[#ed8b36]"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-5.5-2.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM10 12a5.99 5.99 0 00-4.793 2.39A6.483 6.483 0 0010 16.5a6.483 6.483 0 004.793-2.11A5.99 5.99 0 0010 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                  By {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 text-[#ed8b36]"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {formatDate(post.date)}
                </span>
              </div>

              <p className="h-[4.875em] overflow-hidden text-justify text-sm leading-relaxed text-[#625b54] sm:h-[5.25rem] sm:text-base sm:leading-7">
                {post.excerpt}
              </p>

              <div className="pt-2">
                <Link
                  href={`/sudut-inspirasi/${post.slug}`}
                  onClick={rememberListPosition}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2b4869] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xs transition-all hover:bg-[#1e344c] hover:shadow-md hover:shadow-[#2b4869]/25 sm:text-sm"
                >
                  Read More
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}

        {filteredPosts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#eadbbd] bg-white p-12 text-center text-[#625b54]">
            <p className="text-base font-medium">
              Belum ada cerita inspirasi di kategori ini.
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => {
                setCurrentPage(page);
                window.scrollTo({ top: 400, behavior: "smooth" });
              }}
              className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold transition-all ${
                currentPage === page
                  ? "bg-[#2b4869] text-white shadow-md shadow-[#2b4869]/30"
                  : "border border-[#eadbbd] bg-white text-[#625b54] hover:bg-[#fff5df]"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
