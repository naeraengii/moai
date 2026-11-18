/** MOZIP Badge (Style=Weak): h 24, padding 8, radius 4, Caption1-sb. */
export type BadgeTone = "Brand" | "Neutral" | "Positive" | "Warning" | "Critical" | "Informative";

const tones: Record<BadgeTone, string> = {
  Brand: "bg-[var(--color-bg-brand-weak)] text-[color:var(--color-fg-brand)]",
  Neutral: "bg-[var(--color-bg-neutral-weak)] text-[color:var(--color-fg-neutral-muted)]",
  Positive: "bg-[var(--color-bg-positive-weak)] text-[color:var(--color-fg-positive)]",
  Warning: "bg-[var(--color-bg-warning-weak)] text-[color:var(--color-fg-warning)]",
  Critical: "bg-[var(--color-bg-critical-weak)] text-[color:var(--color-fg-critical)]",
  Informative: "bg-[var(--color-bg-informative-weak)] text-[color:var(--color-fg-informative)]",
};

export function Badge({ label, tone = "Brand" }: { label: string; tone?: BadgeTone }) {
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center rounded-[4px] px-2 text-[12px] leading-4 font-semibold tracking-[-0.24px] whitespace-nowrap ${tones[tone]}`}
    >
      {label}
    </span>
  );
}
