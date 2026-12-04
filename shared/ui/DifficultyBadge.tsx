import type { Difficulty } from "@/shared/domain/types";
import { Badge, type BadgeTone } from "./Badge";

const tone: Record<Difficulty, BadgeTone> = {
  초급: "Informative",
  중급: "Brand",
  고급: "Critical",
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return <Badge label={level} tone={tone[level]} />;
}
