import type { StickerName } from "@/shared/ui/Sticker";

// Sticker shown next to a main category's title.
const BY_MAIN_SLUG: Record<string, StickerName> = {
  "ai-dev": "form",
  "ai-use": "checklist",
};

export function categorySticker(mainSlug: string): StickerName {
  return BY_MAIN_SLUG[mainSlug] ?? "bookmark";
}
