import type { ReactNode } from "react";
import { Sticker, type StickerName } from "./Sticker";

/** MOZIP PageHeader title block: Title3-b (28/38) + Body2-r description. */
export function PageHeading({
  title,
  sticker,
  children,
}: {
  title: string;
  sticker?: StickerName;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex items-center gap-4">
      {sticker && <Sticker name={sticker} size={64} />}
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="text-[28px] leading-[38px] font-bold tracking-[-0.56px] text-balance text-[color:var(--color-fg-neutral)]">
          {title}
        </h1>
        {children && (
          <p className="text-[15px] leading-[22px] tracking-[-0.3px] text-[color:var(--color-fg-neutral-muted)]">
            {children}
          </p>
        )}
      </div>
    </div>
  );
}
