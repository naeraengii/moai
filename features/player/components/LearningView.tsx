"use client";

import { useSearchParams } from "next/navigation";
import type { Lecture, Video } from "@/shared/domain/types";
import { formatTotalDuration } from "@/shared/lib/youtube";
import { DifficultyBadge } from "@/shared/ui/DifficultyBadge";
import { Icon } from "@/shared/ui/Icon";
import { VideoInfo } from "./VideoInfo";
import { VideoLink } from "./VideoLink";
import { VideoList } from "./VideoList";
import { YouTubePlayer } from "./YouTubePlayer";

interface LearningLayoutProps {
  lecture: Lecture;
  videos: Video[];
  current: Video;
  onSelect?: (video: Video) => void;
}

function StepLink({ video, direction, onSelect }: { video?: Video; direction: "prev" | "next"; onSelect?: (video: Video) => void }) {
  const label = direction === "prev" ? "이전 영상" : "다음 영상";
  const align = direction === "prev" ? "items-start text-left" : "items-end text-right";
  if (!video) return <div className="hidden sm:block" />;
  return (
    <VideoLink
      video={video}
      onSelect={onSelect}
      className={`flex min-w-0 flex-1 flex-col gap-1 rounded-[12px] border border-[var(--color-stroke-neutral-muted)] px-4 py-3 transition-colors hover:bg-[var(--color-bg-layer-default-pressed)] ${align}`}
    >
      <span className="flex items-center gap-1 text-[13px] text-[color:var(--color-fg-placeholder)]">
        {direction === "prev" && <Icon name="chevron-left" size={16} />}
        {label}
        {direction === "next" && <Icon name="chevron-right" size={16} />}
      </span>
      <span className="w-full truncate text-[14px] font-medium">{video.title}</span>
    </VideoLink>
  );
}

/** Lecture header on top; player, info and prev/next on the left; sticky playlist on the right (below on mobile). */
function LearningLayout({ lecture, videos, current, onSelect }: LearningLayoutProps) {
  const index = videos.indexOf(current);
  const totalSec = videos.reduce((sum, v) => sum + v.durationSec, 0);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <h1 className="text-[24px] leading-[32px] font-bold text-balance md:text-[28px] md:leading-[38px]">{lecture.title}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[color:var(--color-fg-neutral-muted)]">
          <DifficultyBadge level={lecture.difficulty} />
          <span className="flex items-center gap-1">
            <Icon name="list" size={16} />
            <span className="tabular-nums">영상 {videos.length}개</span>
          </span>
          <span className="flex items-center gap-1">
            <Icon name="clock" size={16} />
            <span>총 {formatTotalDuration(totalSec)}</span>
          </span>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
        <div id="player" className="flex min-w-0 scroll-mt-24 flex-col gap-6">
          <YouTubePlayer youtubeVideoId={current.youtubeVideoId} title={current.title} />
          <VideoInfo video={current} order={index + 1} total={videos.length} />
          <nav aria-label="영상 이동" className="flex flex-col gap-3 sm:flex-row">
            <StepLink video={videos[index - 1]} direction="prev" onSelect={onSelect} />
            <StepLink video={videos[index + 1]} direction="next" onSelect={onSelect} />
          </nav>
        </div>
        <aside className="min-w-0 lg:sticky lg:top-[92px] lg:self-start">
          <VideoList videos={videos} current={current} onSelect={onSelect} />
        </aside>
      </div>
    </div>
  );
}

/**
 * Reads the current video from ?v= in the browser only, so the page itself stays static.
 * Switching videos only replaces the URL; there is no server request (FR-VW-05).
 */
export function LearningView({ lecture, videos }: { lecture: Lecture; videos: Video[] }) {
  const searchParams = useSearchParams();
  const v = searchParams.get("v");
  const current = videos.find((video) => video.youtubeVideoId === v) ?? videos[0];

  function select(video: Video) {
    const url = new URL(window.location.href);
    url.searchParams.set("v", video.youtubeVideoId);
    window.history.replaceState(null, "", url);
    const player = document.getElementById("player");
    if (player && player.getBoundingClientRect().top < 0) player.scrollIntoView({ behavior: "smooth" });
  }

  return <LearningLayout lecture={lecture} videos={videos} current={current} onSelect={select} />;
}

/** Static fallback before ?v= is known: first video selected. */
export function LearningViewFallback({ lecture, videos }: { lecture: Lecture; videos: Video[] }) {
  return <LearningLayout lecture={lecture} videos={videos} current={videos[0]} />;
}
