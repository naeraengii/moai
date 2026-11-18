/**
 * Sticker illustrations.
 * - From Figma (브랜딩 전시회 icon set): empty, search, no-position. Art sits in a 105px frame.
 * - Drawn for MOAI in the same style (scripts/generate_stickers.py): 96px files with the
 *   white die-cut outline baked in.
 */
type FigmaSticker = "empty" | "search" | "no-position";
type DrawnSticker =
  | "all"
  | "ai-dev"
  | "ai-use"
  | "basics"
  | "claude"
  | "codex"
  | "chatgpt"
  | "writing"
  | "research"
  | "data"
  | "content"
  | "automation";
export type StickerName = FigmaSticker | DrawnSticker;

// Art root size (px, in the 105px frame) and the tilt applied in the design.
const FIGMA_ART: Record<FigmaSticker, { width: number; height: number; rotate: number }> = {
  empty: { width: 95.3574, height: 84, rotate: 0 },
  search: { width: 84, height: 84.0003, rotate: 6 },
  "no-position": { width: 87.4492, height: 84, rotate: -12 },
};
const FIGMA_FRAME = 105;

const DRAWN_TILT: Record<DrawnSticker, number> = {
  all: -6,
  "ai-dev": 6,
  "ai-use": -6,
  basics: 6,
  claude: -6,
  codex: 6,
  chatgpt: -6,
  writing: 6,
  research: -6,
  data: 6,
  content: -6,
  automation: 6,
};

export function Sticker({ name, size = 96, className = "" }: { name: StickerName; size?: number; className?: string }) {
  const figma = name in FIGMA_ART ? FIGMA_ART[name as FigmaSticker] : null;
  const width = figma ? (figma.width * size) / FIGMA_FRAME : size;
  const height = figma ? (figma.height * size) / FIGMA_FRAME : size;
  const rotate = figma ? figma.rotate : DRAWN_TILT[name as DrawnSticker];

  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG illustration */}
      <img src={`/stickers/${name}.svg`} alt="" width={width} height={height} style={{ transform: `rotate(${rotate}deg)` }} />
    </span>
  );
}
