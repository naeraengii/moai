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
 * MOZIP EmptyState layout (radius 12, padding 64/32, gap 12) on a neutral-weak fill without a stroke,
 * with a sticker in place of the 56px icon slot. Used for FR-LL-04 and FR-SR-04.
 */
export function EmptyState({ title, description, sticker = "empty", showDashboardLink = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[12px] bg-[var(--color-bg-neutral-weak)] px-8 py-14 text-center">
      <Sticker name={sticker} size={72} />
      <div className="flex flex-col items-center gap-1 pt-1">
        <p className="text-[18px] leading-[26px] font-bold text-balance text-[color:var(--color-fg-neutral)]">
          {title}
        </p>
        {description && (
          <p className="max-w-md text-[14px] leading-5 text-[color:var(--color-fg-neutral-muted)]">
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
