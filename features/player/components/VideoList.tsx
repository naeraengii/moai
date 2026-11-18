import type { MouseEvent } from "react";
import type { Video } from "@/shared/domain/types";
import { formatDuration, thumbnailUrl } from "@/shared/lib/youtube";
import { Thumbnail } from "@/shared/ui/Thumbnail";

interface VideoListProps {
  videos: Video[];
  currentId: string;
  onSelect?: (video: Video) => void;
}

/** Videos in learning order with thumbnail, title and duration (FR-VW-01, FR-VW-02). */
export function VideoList({ videos, currentId, onSelect }: VideoListProps) {
  function handleClick(e: MouseEvent, video: Video) {
    if (!onSelect) return; // without JS the plain ?v= link still works
    e.preventDefault();
    onSelect(video);
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold">
        총 <span className="tabular-nums">{videos.length}</span>개
      </p>
      <ol className="flex flex-col gap-1">
        {videos.map((video) => {
          const active = video.youtubeVideoId === currentId;
          return (
            <li key={video.id}>
              <a
                href={`?v=${encodeURIComponent(video.youtubeVideoId)}`}
                onClick={(e) => handleClick(e, video)}
                aria-current={active ? "true" : undefined}
                className={`flex gap-3 rounded-[12px] p-2 transition-colors ${
                  active ? "bg-[var(--color-bg-selected)]" : "hover:bg-[var(--color-bg-neutral-weak)]"
                }`}
              >
                <span className="w-5 shrink-0 pt-1 text-right text-xs text-muted tabular-nums">
                  {video.learningOrder}
                </span>
                <div className="w-28 shrink-0">
                  <Thumbnail src={thumbnailUrl(video.youtubeVideoId)} alt="" />
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className={`line-clamp-2 text-sm leading-5 ${active ? "font-semibold" : ""}`}>
                    {video.title}
                  </p>
                  <span className="text-xs text-muted tabular-nums">{formatDuration(video.durationSec)}</span>
                </div>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
