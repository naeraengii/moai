/** Sticker illustrations (브랜딩 전시회 icon set). Art files live in public/stickers, exported from Figma. */
export type StickerName = "empty" | "search" | "checklist" | "form" | "bookmark" | "no-position";

// Art root size (px, in the 105px sticker frame) and the tilt applied in the design.
const ART: Record<StickerName, { width: number; height: number; rotate: number }> = {
  empty: { width: 95.3574, height: 84, rotate: 0 },
  search: { width: 84, height: 84.0003, rotate: 6 },
  checklist: { width: 84, height: 89.6008, rotate: -6 },
  form: { width: 84.7143, height: 84, rotate: 6 },
  bookmark: { width: 84, height: 84.3502, rotate: 6 },
  "no-position": { width: 87.4492, height: 84, rotate: -12 },
};

const FRAME = 105;

export function Sticker({ name, size = FRAME, className = "" }: { name: StickerName; size?: number; className?: string }) {
  const art = ART[name];
  const scale = size / FRAME;
  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG illustration */}
      <img
        src={`/stickers/${name}.svg`}
        alt=""
        width={art.width * scale}
        height={art.height * scale}
        style={{ transform: `rotate(${art.rotate}deg)` }}
      />
    </span>
  );
}
