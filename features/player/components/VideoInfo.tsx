import type { Video } from "@/shared/domain/types";
import { formatDuration, isPlaceholderVideo, watchUrl } from "@/shared/lib/youtube";
import { Avatar } from "@/shared/ui/Avatar";
import { ButtonLink } from "@/shared/ui/Button";

/** YouTube's play-button mark, used only on the link that opens the video on YouTube. */
function YouTubeLogo() {
  return (
    <svg aria-hidden width="22" height="16" viewBox="0 0 28 20" className="shrink-0">
      <path
        fill="#FF0000"
        d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5c.6-2.2.6-6.9.6-6.9s0-4.7-.6-6.9Z"
      />
      <path fill="#FFFFFF" d="M11.2 14.3 18.5 10l-7.3-4.3v8.6Z" />
    </svg>
  );
}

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
          <Avatar src={video.channel.thumbnailUrl} name={video.channel.name} />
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
            leftIcon={<YouTubeLogo />}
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
