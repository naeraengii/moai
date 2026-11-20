"use client";

import { useState } from "react";
import type { Difficulty, LectureCard as LectureCardData } from "@/shared/domain/types";
import { LectureGrid } from "./LectureGrid";

const LEVELS: Difficulty[] = ["초급", "중급", "고급"];

/** Lecture grid with 전체/초급/중급/고급 chips; filters on the client so the page stays static. */
export function FilterableLectureGrid({ lectures }: { lectures: LectureCardData[] }) {
  const [level, setLevel] = useState<Difficulty | null>(null);
  const shown = level ? lectures.filter((l) => l.difficulty === level) : lectures;

  const options: { value: Difficulty | null; label: string; count: number }[] = [
    { value: null, label: "전체", count: lectures.length },
    ...LEVELS.map((v) => ({ value: v, label: v, count: lectures.filter((l) => l.difficulty === v).length })),
  ];

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="난이도 필터" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const selected = o.value === level;
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={selected}
              onClick={() => setLevel(o.value)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[14px] font-medium transition-colors ${
                selected
                  ? "bg-[var(--color-fg-neutral)] text-[color:var(--color-bg-layer-default)]"
                  : "border border-[var(--color-stroke-neutral-muted)] text-[color:var(--color-fg-neutral-muted)] hover:bg-[var(--color-bg-layer-default-pressed)]"
              }`}
            >
              {o.label}
              <span className={`tabular-nums ${selected ? "opacity-70" : "text-[color:var(--color-fg-placeholder)]"}`}>
                {o.count}
              </span>
            </button>
          );
        })}
      </div>
      {shown.length > 0 ? (
        <LectureGrid lectures={shown} />
      ) : (
        <p className="py-10 text-center text-[14px] text-[color:var(--color-fg-placeholder)]">
          이 난이도의 강의가 아직 없습니다.
        </p>
      )}
    </div>
  );
}
