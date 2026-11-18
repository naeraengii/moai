import type { Difficulty, Video } from "@/shared/domain/types";
import { formatDuration, isPlaceholderVideo, watchUrl } from "@/shared/lib/youtube";
import { ButtonLink } from "@/shared/ui/Button";
import { DifficultyBadge } from "@/shared/ui/DifficultyBadge";
import { Icon } from "@/shared/ui/Icon";

/** Title, source (channel) and description under the player (FR-VW-06). */
export function VideoInfo({ video, difficulty }: { video: Video; difficulty: Difficulty }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-[18px] leading-[26px] font-semibold text-balance">{video.title}</h2>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <DifficultyBadge level={difficulty} />
        <span className="tabular-nums">{formatDuration(video.durationSec)}</span>
        <span>
          출처:{" "}
          <a
            href={video.channel.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:text-accent hover:underline"
          >
            {video.channel.name}
          </a>
        </span>
        {!isPlaceholderVideo(video.youtubeVideoId) && (
          <span className="ml-auto">
            <ButtonLink
              href={watchUrl(video.youtubeVideoId)}
              variant="Secondary"
              external
              leftIcon={<Icon name="link" size={18} />}
            >
              YouTube에서 보기
            </ButtonLink>
          </span>
        )}
      </div>
      {video.description && (
        <p className="whitespace-pre-line rounded-md bg-surface p-4 text-sm leading-6 text-foreground/85">
          {video.description}
        </p>
      )}
    </div>
  );
}
