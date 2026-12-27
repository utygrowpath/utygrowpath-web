"use client";

import Link from "next/link";
import { useEffect } from "react";

import { SmoothImage } from "@/components/ui/smooth-image";
import type { InfoPost } from "@/types/content";

interface InfoListViewProps {
  posts: InfoPost[];
}

const INFO_LIST_POSITION_KEY = "info-list-scroll-position";

export function InfoListView({ posts }: InfoListViewProps) {
  useEffect(() => {
    let frame = 0;

    try {
      const savedScrollY = sessionStorage.getItem(INFO_LIST_POSITION_KEY);
      if (savedScrollY === null) return;

      const scrollY = Number(savedScrollY);
      if (!Number.isFinite(scrollY) || scrollY < 0) {
        sessionStorage.removeItem(INFO_LIST_POSITION_KEY);
        return;
      }

      frame = requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: "instant" });
        sessionStorage.removeItem(INFO_LIST_POSITION_KEY);
      });
    } catch {
      // Storage is optional; navigation must still work when it is blocked.
    }

    return () => cancelAnimationFrame(frame);
  }, []);

  const rememberScrollPosition = () => {
    try {
      sessionStorage.setItem(INFO_LIST_POSITION_KEY, String(window.scrollY));
    } catch {
      // Storage is optional; navigation must still work when it is blocked.
    }
  };

  return (
    <div className="space-y-8">
      {/* Announcements List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            data-reveal-on-view
            className="group relative flex flex-col gap-6 rounded-2xl border border-[#eadbbd] bg-white p-6 shadow-[0_16px_40px_-24px_rgba(77,55,28,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4ad54] hover:shadow-[0_22px_45px_-20px_rgba(77,55,28,0.4)] sm:flex-row sm:items-center sm:p-8"
          >
            {/* Left Circular Badge Logo */}
            <div className="flex shrink-0 items-center justify-center self-start sm:self-center">
                <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-[#eadbbd] bg-gradient-to-br from-[#fffdf8] to-[#fff5df] p-3 shadow-inner sm:h-28 sm:w-28">
                  <SmoothImage
                   src={post.image || "/images/2026/season4/logo/gowpaths4.png"}
                   width={140}
                   height={140}
                   alt={post.imageAlt ?? "Logo UTY Growpath Expo"}
                   shellClassName="block h-16 w-16 sm:h-20 sm:w-20"
                   className="h-16 w-16 object-contain transition-transform duration-500 ease-in-out group-hover:scale-105 sm:h-20 sm:w-20"
                 />
              </div>
            </div>

            {/* Right Information Content */}
              <div className="min-w-0 flex-1 space-y-3">
              <h2 className="text-xl font-bold leading-snug tracking-tight text-[#2b4869] transition-colors group-hover:text-[#8d493a] sm:text-2xl">
                <Link href={`/info/${post.slug}`} onClick={rememberScrollPosition}>
                  {post.title}
                </Link>
              </h2>

              <p className="line-clamp-3 text-left text-sm leading-relaxed text-[#625b54] sm:text-base sm:leading-7">
                {post.excerpt}
              </p>

              <div className="pt-2">
                <Link
                  href={`/info/${post.slug}`}
                  onClick={rememberScrollPosition}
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

        {posts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#eadbbd] bg-white p-12 text-center text-[#625b54]">
            <p className="text-base font-medium">Belum ada informasi yang tersedia.</p>
          </div>
        )}
      </div>
    </div>
  );
}
