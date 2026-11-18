import type { Difficulty } from "@/shared/domain/types";

const styles: Record<Difficulty, string> = {
  초급: "bg-[var(--level-beginner-soft)] text-[var(--level-beginner)]",
  중급: "bg-[var(--level-intermediate-soft)] text-[var(--level-intermediate)]",
  고급: "bg-[var(--level-advanced-soft)] text-[var(--level-advanced)]",
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span className={`inline-flex rounded px-1.5 py-0.5 text-[11px] font-semibold ${styles[level]}`}>
      {level}
    </span>
  );
}
