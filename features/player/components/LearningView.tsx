"use client";

import { useSearchParams } from "next/navigation";
import type { Difficulty, Video } from "@/shared/domain/types";
import { VideoInfo } from "./VideoInfo";
import { VideoList } from "./VideoList";
import { YouTubePlayer } from "./YouTubePlayer";

interface LearningLayoutProps {
  videos: Video[];
  difficulty: Difficulty;
  current: Video;
  onSelect?: (video: Video) => void;
}

/** Mock-up layout: video list on the left, player and info on the right; list moves below on mobile. */
function LearningLayout({ videos, difficulty, current, onSelect }: LearningLayoutProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-4 lg:order-2">
        <YouTubePlayer youtubeVideoId={current.youtubeVideoId} title={current.title} />
        <VideoInfo video={current} difficulty={difficulty} />
      </div>
      <div className="min-w-0 lg:order-1">
        <VideoList videos={videos} currentId={current.youtubeVideoId} onSelect={onSelect} />
      </div>
    </div>
  );
}

/**
 * Reads the current video from ?v= in the browser only, so the page itself stays static.
 * Switching videos only replaces the URL; there is no server request (FR-VW-05).
 */
export function LearningView({ videos, difficulty }: { videos: Video[]; difficulty: Difficulty }) {
  const searchParams = useSearchParams();
  const v = searchParams.get("v");
  const current = videos.find((video) => video.youtubeVideoId === v) ?? videos[0];

  function select(video: Video) {
    const url = new URL(window.location.href);
    url.searchParams.set("v", video.youtubeVideoId);
    window.history.replaceState(null, "", url);
  }

  return <LearningLayout videos={videos} difficulty={difficulty} current={current} onSelect={select} />;
}

/** Static fallback before ?v= is known: first video selected. */
export function LearningViewFallback({ videos, difficulty }: { videos: Video[]; difficulty: Difficulty }) {
  return <LearningLayout videos={videos} difficulty={difficulty} current={videos[0]} />;
}
