"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/shared/domain/types";
import { formatDuration, thumbnailUrl } from "@/shared/lib/youtube";
import { VideoLink } from "./VideoLink";

interface VideoListProps {
  videos: Video[];
  current: Video;
  onSelect?: (video: Video) => void;
}

/** Three bouncing bars marking the video that is playing. */
function PlayingBars() {
  return (
    <span aria-hidden className="inline-flex h-3 items-end gap-[2px]">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          style={{ animationDelay: `${delay}ms` }}
          className="h-full w-[3px] origin-bottom rounded-full bg-current motion-safe:animate-[playing-bar_900ms_ease-in-out_infinite]"
        />
      ))}
    </span>
  );
}

/**
 * Playlist panel styled after SEED List: List Header with a progress bar, List Items with a
 * thumbnail prefix (Image Frame), title and detail, a highlighted current item, and Scroll Fog
 * at the edges of the scroll area (FR-VW-01, FR-VW-02).
 */
export function VideoList({ videos, current, onSelect }: VideoListProps) {
  const position = videos.indexOf(current) + 1;
  const listRef = useRef<HTMLOListElement>(null);
  const [fog, setFog] = useState({ top: false, bottom: false });

  function updateFog() {
    const el = listRef.current;
    if (!el) return;
    setFog({ top: el.scrollTop > 1, bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 1 });
  }

  // Keep the current item visible inside the panel without scrolling the page.
  useEffect(() => {
    const el = listRef.current;
    const item = el?.querySelector<HTMLElement>('[aria-current="true"]');
    if (el && item) {
      const top = item.offsetTop - el.offsetTop;
      if (top < el.scrollTop || top + item.offsetHeight > el.scrollTop + el.clientHeight) {
        el.scrollTo({ top: top - 8, behavior: "smooth" });
      }
    }
    updateFog();
  }, [current]);

  const fogMask = `linear-gradient(to bottom, ${fog.top ? "transparent, black 20px" : "black"}, ${
    fog.bottom ? "black calc(100% - 20px), transparent" : "black"
  })`;

  return (
    <section className="flex flex-col overflow-hidden rounded-[16px] border border-[var(--color-stroke-neutral-muted)] bg-[var(--color-bg-layer-default)] lg:max-h-[calc(100vh-124px)]">
      <header className="flex flex-col gap-3 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] leading-[22px] font-bold">강의 목차</h2>
          <span className="text-[14px] text-[color:var(--color-fg-neutral-subtle)] tabular-nums">
            <span className="font-semibold text-[color:var(--color-fg-neutral)]">{position}</span> / {videos.length}
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="강의 진행 위치"
          aria-valuemin={1}
          aria-valuemax={videos.length}
          aria-valuenow={position}
          className="h-1 overflow-hidden rounded-full bg-[var(--color-bg-neutral-weak)]"
        >
          <div
            className="h-full rounded-full bg-[var(--color-bg-brand-solid)] transition-[width] duration-300"
            style={{ width: `${(position / videos.length) * 100}%` }}
          />
        </div>
      </header>
      <ol
        ref={listRef}
        onScroll={updateFog}
        style={{ maskImage: fogMask, WebkitMaskImage: fogMask }}
        className="flex flex-col overflow-y-auto overscroll-contain px-1.5 pb-1.5"
      >
        {videos.map((video) => {
          const active = video === current;
          return (
            <li key={video.id}>
              <VideoLink
                video={video}
                onSelect={onSelect}
                aria-current={active ? "true" : undefined}
                className={`group flex items-start gap-2.5 rounded-[10px] px-2 py-2.5 transition-colors duration-150 ${
                  active ? "bg-[var(--color-bg-brand-weak)]" : "hover:bg-[var(--color-bg-neutral-weak)]"
                }`}
              >
                <span
                  className={`w-5 shrink-0 self-center text-center text-[13px] tabular-nums ${
                    active ? "font-bold text-[color:var(--color-fg-brand)]" : "text-[color:var(--color-fg-neutral-subtle)]"
                  }`}
                >
                  {video.learningOrder}
                </span>
                <span className="relative w-[112px] shrink-0 transition-transform duration-150 group-active:scale-[0.98]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps Vercel image optimization quota unused */}
                  <img
                    src={thumbnailUrl(video.youtubeVideoId) ?? undefined}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full rounded-[8px] bg-[var(--color-bg-neutral-weak)] object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 rounded-[8px] border border-black/[0.06] dark:border-white/10" />
                  <span className="absolute right-1 bottom-1 rounded-[4px] bg-black/75 px-1 text-[11px] leading-4 font-medium text-white tabular-nums">
                    {formatDuration(video.durationSec)}
                  </span>
                </span>
                <span className="flex min-w-0 flex-col gap-0.5 pr-1 transition-transform duration-150 group-active:scale-[0.98]">
                  <span
                    className={`line-clamp-2 text-[14px] leading-5 ${
                      active ? "font-semibold text-[color:var(--color-fg-neutral)]" : "text-[color:var(--color-fg-neutral)]"
                    }`}
                  >
                    {video.title}
                  </span>
                  <span className="flex min-w-0 items-center gap-1 text-[13px] leading-[18px] text-[color:var(--color-fg-neutral-subtle)]">
                    {active && (
                      <>
                        <span className="flex shrink-0 items-center gap-1 font-semibold text-[color:var(--color-fg-brand)]">
                          <PlayingBars />
                          재생 중
                        </span>
                        <span aria-hidden>·</span>
                      </>
                    )}
                    <span className="truncate">{video.channel.name}</span>
                  </span>
                </span>
              </VideoLink>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
