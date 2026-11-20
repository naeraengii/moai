"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/shared/domain/types";
import { formatDuration, formatTotalDuration, thumbnailUrl } from "@/shared/lib/youtube";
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

function PlayGlyph({ size }: { size: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
      <path d="M5 3.4v9.2a.6.6 0 0 0 .92.5l7.2-4.6a.6.6 0 0 0 0-1L5.92 2.9A.6.6 0 0 0 5 3.4Z" />
    </svg>
  );
}

/**
 * Playlist panel styled after SEED List: a List Header with remaining time and a segmented
 * progress bar, then List Items laid out as a stepper (numbered dots joined by a line) with a
 * thumbnail, title and channel. The current item is highlighted; Scroll Fog marks hidden items
 * at the edges of the scroll area (FR-VW-01, FR-VW-02).
 */
export function VideoList({ videos, current, onSelect }: VideoListProps) {
  const index = videos.indexOf(current);
  const remaining = videos.slice(index);
  const remainingSec = remaining.reduce((sum, v) => sum + v.durationSec, 0);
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
    <section className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--color-stroke-neutral-muted)] bg-[var(--color-bg-layer-default)] lg:max-h-[calc(100vh-124px)]">
      <header className="flex flex-col gap-3 border-b border-[var(--color-stroke-neutral-muted)] px-5 pt-5 pb-4">
        <div className="flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-[17px] leading-6 font-bold">강의 목차</h2>
            <p className="text-[13px] text-[color:var(--color-fg-neutral-subtle)] tabular-nums">
              {remaining.length > 1
                ? `남은 영상 ${remaining.length - 1}개 · ${formatTotalDuration(remainingSec)} 남음`
                : "마지막 영상입니다"}
            </p>
          </div>
          <p className="shrink-0 text-[13px] text-[color:var(--color-fg-neutral-subtle)] tabular-nums">
            <span className="text-[20px] leading-6 font-bold text-[color:var(--color-fg-neutral)]">{index + 1}</span>
            <span className="mx-0.5">/</span>
            {videos.length}
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="강의 진행 위치"
          aria-valuemin={1}
          aria-valuemax={videos.length}
          aria-valuenow={index + 1}
          className="flex gap-1"
        >
          {videos.map((v, i) => (
            <span
              key={v.id}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                i <= index ? "bg-[var(--color-bg-brand-solid)]" : "bg-[var(--color-bg-neutral-weak)]"
              }`}
            />
          ))}
        </div>
      </header>
      <ol
        ref={listRef}
        onScroll={updateFog}
        style={{ maskImage: fogMask, WebkitMaskImage: fogMask }}
        className="flex flex-col overflow-y-auto overscroll-contain p-2"
      >
        {videos.map((video, i) => {
          const active = video === current;
          const last = i === videos.length - 1;
          return (
            <li key={video.id} className="relative">
              {/* Stepper line joining this dot to the next one */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute top-[calc(50%+14px)] bottom-[calc(-50%+14px)] left-[25px] w-px bg-[var(--color-stroke-neutral-muted)]"
                />
              )}
              <VideoLink
                video={video}
                onSelect={onSelect}
                aria-current={active ? "true" : undefined}
                className={`group relative flex items-center gap-3 rounded-[14px] px-3 py-2.5 transition-colors duration-150 ${
                  active ? "bg-[var(--color-bg-brand-weak)]" : "hover:bg-[var(--color-bg-neutral-weak)]"
                }`}
              >
                <span
                  className={`relative z-10 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tabular-nums transition-colors ${
                    active
                      ? "bg-[var(--color-bg-brand-solid)] text-[color:var(--color-fg-on-brand-solid)]"
                      : "border border-[var(--color-stroke-neutral-muted)] bg-[var(--color-bg-layer-default)] text-[color:var(--color-fg-neutral-subtle)] group-hover:border-[var(--color-stroke-neutral-weak)] group-hover:text-[color:var(--color-fg-neutral)]"
                  }`}
                >
                  {active ? <PlayGlyph size={12} /> : video.learningOrder}
                </span>
                <span className="relative w-[104px] shrink-0 overflow-hidden rounded-[8px] transition-transform duration-150 group-active:scale-[0.98]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps Vercel image optimization quota unused */}
                  <img
                    src={thumbnailUrl(video.youtubeVideoId) ?? undefined}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full bg-[var(--color-bg-neutral-weak)] object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 rounded-[8px] border border-black/[0.06] dark:border-white/10" />
                  {!active && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <PlayGlyph size={20} />
                    </span>
                  )}
                  <span className="absolute right-1 bottom-1 rounded-[4px] bg-black/75 px-1 text-[11px] leading-4 font-medium text-white tabular-nums">
                    {formatDuration(video.durationSec)}
                  </span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1 transition-transform duration-150 group-active:scale-[0.98]">
                  <span
                    className={`line-clamp-2 text-[14px] leading-5 text-[color:var(--color-fg-neutral)] ${
                      active ? "font-semibold" : ""
                    }`}
                  >
                    {video.title}
                  </span>
                  <span className="flex min-w-0 items-center gap-1 text-[12px] leading-4 text-[color:var(--color-fg-neutral-subtle)]">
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
