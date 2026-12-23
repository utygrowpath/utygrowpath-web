"use client";

import { useState } from "react";
import Image from "next/image";

type YouTubeClickToLoadProps = {
  videoId: string;
  title: string;
  channel?: string;
  poster?: string;
  className?: string;
  frameClassName?: string;
};

export function YouTubeClickToLoad({
  videoId,
  title,
  channel = "Growpath Expo Season 4",
  poster,
  className = "",
  frameClassName = "",
}: YouTubeClickToLoadProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnail = poster ?? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className={`relative aspect-video overflow-hidden bg-[#23201d] ${className}`}>
      {isPlaying ? (
        <iframe
          className={`absolute left-0 top-0 block ${frameClassName}`}
          style={{ width: "100%", height: "100%" }}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          width="1280"
          height="720"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="group absolute inset-0 flex h-full w-full items-center justify-center">
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1024px"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/35 transition-colors group-hover:from-black/75" />
          <span className="absolute inset-x-4 top-3 flex items-center gap-2.5 text-left text-white sm:inset-x-6 sm:top-4">
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 sm:h-10 sm:w-10 sm:p-1.5">
              <Image
                src="/images/2026/season4/logo/gowpaths4.png"
                alt=""
                width={410}
                height={500}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold leading-5 drop-shadow sm:text-base">{title}</span>
              <span className="block text-xs font-medium text-white/90 drop-shadow">{channel}</span>
            </span>
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Putar video ${title}. Video dimuat dari YouTube setelah dipilih.`}
            className="relative flex h-12 w-[68px] cursor-pointer items-center justify-center rounded-xl bg-[#f00] text-white transition-transform group-hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#f7cb4d] sm:h-[58px] sm:w-[82px]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6 sm:h-7 sm:w-7">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 inline-flex min-h-11 items-center rounded-full bg-black/55 px-3 text-xs font-semibold text-white transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7cb4d] sm:bottom-4 sm:right-4"
          >
            Tonton di YouTube
          </a>
        </div>
      )}
    </div>
  );
}
