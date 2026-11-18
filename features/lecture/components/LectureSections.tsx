import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { LectureSection } from "../server/getLectures";
import { LectureRow } from "./LectureGrid";

/** Sub-category sections, each with a card row and a "더보기" link to the sub-category page. */
export function LectureSections({ mainSlug, sections }: { mainSlug: string; sections: LectureSection[] }) {
  return (
    <div className="flex flex-col gap-10">
      {sections.map(({ subCategory, lectures }) => (
        <section key={subCategory.id} className="flex flex-col gap-3">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-lg font-semibold">{subCategory.name}</h2>
            <Link
              href={`/dashboard/${mainSlug}/${subCategory.slug}`}
              className="flex shrink-0 items-center text-sm text-muted hover:text-accent"
            >
              더보기
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          {lectures.length > 0 ? (
            <LectureRow lectures={lectures} />
          ) : (
            <p className="rounded-md border border-dashed border-border px-4 py-6 text-sm text-muted">
              아직 등록된 강의가 없습니다.
            </p>
          )}
        </section>
      ))}
    </div>
  );
}
