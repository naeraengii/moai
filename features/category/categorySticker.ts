import type { StickerName } from "@/shared/ui/Sticker";

// A sticker for every category page; sub-categories get their own, main categories theirs.
const BY_SUB_SLUG: Record<string, StickerName> = {
  basics: "basics",
  claude: "claude",
  codex: "codex",
  chatgpt: "chatgpt",
  writing: "writing",
  research: "research",
  data: "data",
  content: "content",
  automation: "automation",
};

const BY_MAIN_SLUG: Record<string, StickerName> = {
  "ai-dev": "ai-dev",
  "ai-use": "ai-use",
};

export function categorySticker(mainSlug: string, subSlug?: string): StickerName {
  return (subSlug && BY_SUB_SLUG[subSlug]) || BY_MAIN_SLUG[mainSlug] || "all";
}
