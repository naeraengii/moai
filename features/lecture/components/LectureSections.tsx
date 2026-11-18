import { SectionHeader } from "@/shared/ui/SectionHeader";
import type { LectureSection } from "../server/getLectures";
import { LectureRow } from "./LectureGrid";

/** Sub-category sections, each with a card row and a "더보기" link to the sub-category page. */
export function LectureSections({ mainSlug, sections }: { mainSlug: string; sections: LectureSection[] }) {
  return (
    <div className="flex flex-col gap-10">
      {sections.map(({ subCategory, lectures }) => (
        <section key={subCategory.id} className="flex flex-col gap-4">
          <SectionHeader
            as="h3"
            title={subCategory.name}
            href={`/dashboard/${mainSlug}/${subCategory.slug}`}
            linkLabel="더보기"
          />
          {lectures.length > 0 ? (
            <LectureRow lectures={lectures} />
          ) : (
            <p className="rounded-[8px] border border-dashed border-[var(--color-stroke-neutral-weak)] px-4 py-6 text-[14px] text-[color:var(--color-fg-placeholder)]">
              아직 등록된 강의가 없습니다.
            </p>
          )}
        </section>
      ))}
    </div>
  );
}
