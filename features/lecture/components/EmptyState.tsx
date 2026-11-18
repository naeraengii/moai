import { ButtonLink } from "@/shared/ui/Button";
import { Icon } from "@/shared/ui/Icon";
import { Sticker, type StickerName } from "@/shared/ui/Sticker";

interface EmptyStateProps {
  title: string;
  description?: string;
  sticker?: StickerName;
  showDashboardLink?: boolean;
}

/**
 * MOZIP EmptyState layout (layer bg, stroke-neutral-weak, radius 12, padding 64/32, gap 12),
 * with a sticker in place of the 56px icon slot. Used for FR-LL-04 and FR-SR-04.
 */
export function EmptyState({ title, description, sticker = "empty", showDashboardLink = true }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[12px] border border-[var(--color-stroke-neutral-weak)] bg-[var(--color-bg-layer-default)] px-8 py-16 text-center">
      <Sticker name={sticker} size={88} />
      <div className="flex flex-col items-center gap-1 pt-1">
        <p className="text-[20px] leading-7 font-bold tracking-[-0.4px] text-balance text-[color:var(--color-fg-neutral)]">
          {title}
        </p>
        {description && (
          <p className="max-w-md text-[15px] leading-[22px] tracking-[-0.3px] text-[color:var(--color-fg-neutral-muted)]">
            {description}
          </p>
        )}
      </div>
      {showDashboardLink && (
        <div className="flex gap-2 pt-2">
          <ButtonLink href="/dashboard" rightIcon={<Icon name="arrow-right" size={18} />}>
            전체 강의 보기
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
