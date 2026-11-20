import type { Video } from "@/shared/domain/types";
import { formatDuration, isPlaceholderVideo, watchUrl } from "@/shared/lib/youtube";
import { ButtonLink } from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";

/** Title, source (channel) and description under the player (FR-VW-06). */
export function VideoInfo({ video, order, total }: { video: Video; order: number; total: number }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <p className="text-[13px] font-medium text-[color:var(--color-fg-brand)] tabular-nums">
          {order}강 / {total}강 · {formatDuration(video.durationSec)}
        </p>
        <h2 className="text-[20px] leading-[28px] font-semibold text-balance">{video.title}</h2>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={video.channel.youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-center gap-2.5"
        >
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg-neutral-weak)] text-[14px] font-semibold text-[color:var(--color-fg-neutral-muted)]"
          >
            {video.channel.name.slice(0, 1)}
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-[12px] text-[color:var(--color-fg-placeholder)]">출처</span>
            <span className="truncate text-[14px] font-medium group-hover:underline">{video.channel.name}</span>
          </span>
        </a>
        {!isPlaceholderVideo(video.youtubeVideoId) && (
          <ButtonLink
            href={watchUrl(video.youtubeVideoId)}
            variant="Secondary"
            external
            leftIcon={<Icon name="link" size={18} />}
          >
            YouTube에서 보기
          </ButtonLink>
        )}
      </div>
      {video.description && (
        <p className="rounded-[12px] bg-[var(--color-bg-neutral-weak)] p-4 text-[14px] leading-6 whitespace-pre-line text-[color:var(--color-fg-neutral-muted)]">
          {video.description}
        </p>
      )}
    </div>
  );
}
