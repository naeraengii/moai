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
    <Link href={`/lectures/${lecture.id}`} className="group flex flex-col gap-2 rounded-lg outline-offset-4">
      <Thumbnail
        src={src}
        alt={lecture.title}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
      />
      <div className="flex flex-col gap-1 px-0.5">
        <div className="flex items-center gap-2">
          <DifficultyBadge level={lecture.difficulty} />
          <span className="text-xs text-muted tabular-nums">영상 {lecture.videoCount}개</span>
        </div>
        <p className="line-clamp-2 text-sm font-semibold leading-5 group-hover:text-accent">{lecture.title}</p>
      </div>
    </Link>
  );
}
