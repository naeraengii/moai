"use client";

import { useSearchParams } from "next/navigation";
import type { ChannelVideo, Lecture, Video } from "@/shared/domain/types";
import { formatTotalDuration } from "@/shared/lib/youtube";
import { DifficultyBadge } from "@/shared/ui/DifficultyBadge";
import { Icon } from "@/shared/ui/Icon";
import { ChannelCard } from "./ChannelCard";
import { VideoInfo } from "./VideoInfo";
import { VideoList } from "./VideoList";
import { YouTubePlayer } from "./YouTubePlayer";

interface LearningLayoutProps {
  lecture: Lecture;
  videos: Video[];
  current: Video;
  channelVideos: Record<number, ChannelVideo[]>;
  onSelect?: (video: Video) => void;
}

/** Lecture header on top; player and info on the left; sticky playlist on the right (below on mobile). */
function LearningLayout({ lecture, videos, current, channelVideos, onSelect }: LearningLayoutProps) {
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
          <VideoInfo video={current} />
          <ChannelCard
            channel={current.channel}
            videos={channelVideos[current.channel.id] ?? []}
            currentVideoId={current.youtubeVideoId}
          />
        </div>
        <aside className="min-w-0 lg:sticky lg:top-[92px] lg:self-start">
          <VideoList videos={videos} current={current} onSelect={onSelect} />
        </aside>
      </div>
    </div>
  );
}

interface LearningViewProps {
  lecture: Lecture;
  videos: Video[];
  channelVideos: Record<number, ChannelVideo[]>;
}

/**
 * Reads the current video from ?v= in the browser only, so the page itself stays static.
 * Switching videos only replaces the URL; there is no server request (FR-VW-05).
 */
export function LearningView({ lecture, videos, channelVideos }: LearningViewProps) {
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

  return <LearningLayout lecture={lecture} videos={videos} current={current} channelVideos={channelVideos} onSelect={select} />;
}

/** Static fallback before ?v= is known: first video selected. */
export function LearningViewFallback({ lecture, videos, channelVideos }: LearningViewProps) {
  return <LearningLayout lecture={lecture} videos={videos} current={videos[0]} channelVideos={channelVideos} />;
}
