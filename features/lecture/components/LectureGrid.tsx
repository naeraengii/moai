import type { LectureCard as LectureCardData } from "@/shared/domain/types";
import { LectureCard } from "./LectureCard";

export function LectureGrid({ lectures }: { lectures: LectureCardData[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {lectures.map((lecture) => (
        <li key={lecture.id} className="min-w-0">
          <LectureCard lecture={lecture} />
        </li>
      ))}
    </ul>
  );
}

