import Link from "next/link";
import type { ReactNode } from "react";

/** MOZIP Button, Size=M: h 40, padding 16, radius 6, gap 4, Body2-sb, 18px icons. */
type Variant = "Primary" | "Secondary";

const variants: Record<Variant, string> = {
  Primary:
    "bg-[var(--color-bg-brand-solid)] text-[color:var(--color-fg-on-brand-solid)] hover:bg-[var(--color-bg-brand-solid-pressed)]",
  Secondary:
    "border border-[var(--color-stroke-neutral-muted)] bg-[var(--color-bg-layer-default)] text-[color:var(--color-fg-neutral)] hover:border-[var(--color-stroke-neutral-weak)] hover:bg-[var(--color-bg-layer-default-pressed)]",
};

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({ href, variant = "Primary", leftIcon, rightIcon, external, children }: ButtonLinkProps) {
  const className = `inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-[6px] px-4 text-[15px] leading-[22px] font-semibold tracking-[-0.3px] whitespace-nowrap transition-colors ${variants[variant]}`;
  const content = (
    <>
      {leftIcon}
      {children}
      {rightIcon}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
