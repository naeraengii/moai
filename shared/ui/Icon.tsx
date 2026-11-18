import type { CSSProperties } from "react";

/** MOZIP Shared Components icon set (24 grid). Files live in public/icons, exported from Figma. */
export type IconName =
  | "search"
  | "close"
  | "chevron-right"
  | "chevron-left"
  | "list"
  | "link"
  | "rows"
  | "arrow-right"
  | "clock";

interface IconProps {
  name: IconName;
  /** IconSlot sizes: S 16, M 20, L 24 (buttons use 18). */
  size?: 16 | 18 | 20 | 24;
  className?: string;
}

/**
 * The exported SVGs are single-color fills, so they are applied as a CSS mask and painted with
 * currentColor. The files stay untouched and the icon follows text color in both themes.
 */
export function Icon({ name, size = 24, className = "" }: IconProps) {
  const url = `url(/icons/${name}.svg)`;
  const style: CSSProperties = {
    width: size,
    height: size,
    maskImage: url,
    WebkitMaskImage: url,
    maskSize: "100% 100%",
    WebkitMaskSize: "100% 100%",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
  };
  return <span aria-hidden className={`inline-block shrink-0 bg-current ${className}`} style={style} />;
}
