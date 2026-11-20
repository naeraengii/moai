import type { Video } from "@/shared/domain/types";
import { formatDuration, thumbnailUrl } from "@/shared/lib/youtube";
import { Thumbnail } from "@/shared/ui/Thumbnail";
import { VideoLink } from "./VideoLink";

interface VideoListProps {
  videos: Video[];
  current: Video;
  onSelect?: (video: Video) => void;
}

/** Playlist panel: videos in learning order with thumbnail, title and duration (FR-VW-01, FR-VW-02). */
export function VideoList({ videos, current, onSelect }: VideoListProps) {
  const position = videos.indexOf(current) + 1;

  return (
    <section className="flex flex-col overflow-hidden rounded-[16px] border border-[var(--color-stroke-neutral-muted)] lg:max-h-[calc(100vh-124px)]">
      <header className="flex items-center justify-between border-b border-[var(--color-stroke-neutral-muted)] px-5 py-4">
        <h2 className="text-[16px] font-semibold">강의 목차</h2>
        <span className="text-[14px] text-[color:var(--color-fg-placeholder)] tabular-nums">
          <span className="font-semibold text-[color:var(--color-fg-brand)]">{position}</span> / {videos.length}
        </span>
      </header>
      <ol className="flex flex-col gap-0.5 overflow-y-auto p-2">
        {videos.map((video) => {
          const active = video === current;
          return (
            <li key={video.id}>
              <VideoLink
                video={video}
                onSelect={onSelect}
                aria-current={active ? "true" : undefined}
                className={`flex items-center gap-3 rounded-[12px] p-2 transition-colors ${
                  active ? "bg-[var(--color-bg-selected)]" : "hover:bg-[var(--color-bg-neutral-weak)]"
                }`}
              >
                <span
                  className={`w-5 shrink-0 text-center text-[13px] tabular-nums ${
                    active ? "font-semibold text-[color:var(--color-fg-brand)]" : "text-[color:var(--color-fg-placeholder)]"
                  }`}
                >
                  {video.learningOrder}
                </span>
                <div className="relative w-28 shrink-0">
                  <Thumbnail src={thumbnailUrl(video.youtubeVideoId)} alt="" className="!rounded-[8px]" />
                  <span className="absolute right-1 bottom-1 rounded-[4px] bg-black/75 px-1 text-[11px] leading-4 font-medium text-white tabular-nums">
                    {formatDuration(video.durationSec)}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className={`line-clamp-2 text-[14px] leading-5 ${active ? "font-semibold" : ""}`}>{video.title}</p>
                  {active && <span className="text-[12px] font-medium text-[color:var(--color-fg-brand)]">재생 중</span>}
                </div>
              </VideoLink>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
