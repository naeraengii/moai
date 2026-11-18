import Link from "next/link";
import { Icon } from "./Icon";

/** MOZIP SectionHeader: section title + "전체 보기" link. */
export function SectionHeader({
  title,
  href,
  linkLabel = "전체 보기",
  as: Heading = "h2",
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className="flex items-center gap-4">
      <Heading className="min-w-0 flex-1 text-[20px] leading-7 font-semibold tracking-[-0.4px] text-[color:var(--color-fg-neutral)]">
        {title}
      </Heading>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-0.5 text-[15px] leading-[22px] font-medium tracking-[-0.3px] text-[color:var(--color-fg-neutral-subtle)] hover:text-[color:var(--color-fg-neutral)]"
        >
          {linkLabel}
          <Icon name="chevron-right" size={24} />
        </Link>
      )}
    </div>
  );
}
