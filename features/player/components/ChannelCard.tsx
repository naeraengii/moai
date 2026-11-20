import Link from "next/link";
import type { Channel, ChannelVideo } from "@/shared/domain/types";
import { formatDuration, thumbnailUrl } from "@/shared/lib/youtube";
import { Avatar } from "@/shared/ui/Avatar";
import { Icon } from "@/shared/ui/Icon";

/** Channel of the current video: profile, link to the channel, and its other videos on MOAI. */
export function ChannelCard({
  channel,
  videos,
  currentVideoId,
}: {
  channel: Channel;
  videos: ChannelVideo[];
  currentVideoId: string;
}) {
  const others = videos.filter((v) => v.youtubeVideoId !== currentVideoId).slice(0, 4);

  return (
    <section className="flex flex-col gap-5 rounded-[16px] border border-[var(--color-stroke-neutral-muted)] p-5">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar src={channel.thumbnailUrl} name={channel.name} size={56} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-[12px] font-medium text-[color:var(--color-fg-neutral-subtle)]">이 영상을 만든 채널</p>
          <h2 className="truncate text-[17px] leading-6 font-bold">{channel.name}</h2>
          <p className="text-[13px] text-[color:var(--color-fg-neutral-subtle)] tabular-nums">
            MOAI에 있는 영상 {videos.length}개
          </p>
        </div>
        <a
          href={channel.youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[var(--color-fg-neutral)] pr-3 pl-4 text-[14px] font-semibold text-[color:var(--color-bg-layer-default)] transition-opacity hover:opacity-85"
        >
          채널 보러 가기
          <Icon name="chevron-right" size={18} />
        </a>
      </div>

      {others.length > 0 ? (
        <div className="flex flex-col gap-3">
          <h3 className="text-[14px] font-semibold text-[color:var(--color-fg-neutral-muted)]">이 채널의 다른 영상</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {others.map((v) => (
              <li key={v.youtubeVideoId} className="min-w-0">
                <Link
                  href={`/lectures/${v.lectureId}?v=${encodeURIComponent(v.youtubeVideoId)}`}
                  className="group flex items-center gap-3 rounded-[10px] p-1.5 transition-colors hover:bg-[var(--color-bg-neutral-weak)]"
                >
                  <span className="relative w-[104px] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps Vercel image optimization quota unused */}
                    <img
                      src={thumbnailUrl(v.youtubeVideoId) ?? undefined}
                      alt=""
                      loading="lazy"
                      className="aspect-video w-full rounded-[8px] bg-[var(--color-bg-neutral-weak)] object-cover"
                    />
                    <span className="pointer-events-none absolute inset-0 rounded-[8px] border border-black/[0.06] dark:border-white/10" />
                    <span className="absolute right-1 bottom-1 rounded-[4px] bg-black/75 px-1 text-[11px] leading-4 font-medium text-white tabular-nums">
                      {formatDuration(v.durationSec)}
                    </span>
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="line-clamp-2 text-[14px] leading-5">{v.title}</span>
                    <span className="truncate text-[12px] text-[color:var(--color-fg-neutral-subtle)]">{v.lectureTitle}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="rounded-[10px] bg-[var(--color-bg-neutral-weak)] px-4 py-3 text-[13px] text-[color:var(--color-fg-neutral-subtle)]">
          MOAI에는 아직 이 채널의 영상이 이것 하나뿐입니다. 더 많은 영상은 채널에서 볼 수 있습니다.
        </p>
      )}
    </section>
  );
}
