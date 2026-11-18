import type { LectureCard as LectureCardData } from "@/shared/domain/types";
import { LectureCard } from "./LectureCard";

export function LectureGrid({ lectures }: { lectures: LectureCardData[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {lectures.map((lecture) => (
        <li key={lecture.id} className="min-w-0">
          <LectureCard lecture={lecture} />
        </li>
      ))}
    </ul>
  );
}

/** One horizontal, scrollable row of cards (used for the overview pages). */
export function LectureRow({ lectures }: { lectures: LectureCardData[] }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 md:-mx-8 md:px-8">
      <ul className="flex w-max gap-4">
        {lectures.map((lecture) => (
          <li key={lecture.id} className="w-[72vw] max-w-[300px] shrink-0 sm:w-[260px] lg:w-[280px]">
            <LectureCard lecture={lecture} />
          </li>
        ))}
      </ul>
    </div>
  );
}
