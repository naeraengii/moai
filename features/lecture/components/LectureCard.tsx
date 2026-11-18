import Link from "next/link";
import type { LectureCard as LectureCardData } from "@/shared/domain/types";
import { thumbnailUrl } from "@/shared/lib/youtube";
import { DifficultyBadge } from "@/shared/ui/DifficultyBadge";
import { Thumbnail } from "@/shared/ui/Thumbnail";

/** Card with title, thumbnail, difficulty and video count (FR-LL-02); links to Learning (FR-LL-03). */
export function LectureCard({ lecture }: { lecture: LectureCardData }) {
  const src =
    lecture.thumbnailUrl ?? (lecture.firstYoutubeVideoId ? thumbnailUrl(lecture.firstYoutubeVideoId) : null);

  return (
    <Link href={`/lectures/${lecture.id}`} className="group flex flex-col gap-3 rounded-[16px] outline-offset-4">
      <Thumbnail
        src={src}
        alt={lecture.title}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
      />
      <div className="flex flex-col gap-1.5 px-0.5">
        <p className="line-clamp-2 text-[18px] leading-[26px] font-medium text-[color:var(--color-fg-neutral)]">{lecture.title}</p>
        <div className="flex items-center gap-2">
          <DifficultyBadge level={lecture.difficulty} />
          <span className="text-[13px] text-[color:var(--color-fg-placeholder)] tabular-nums">영상 {lecture.videoCount}개</span>
        </div>
      </div>
    </Link>
  );
}
