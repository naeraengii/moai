import { Sticker, type StickerName } from "./Sticker";

/** Page title in the docs-site style: large title with a category sticker, no subtitle. */
export function PageHeading({ title, sticker }: { title: string; sticker?: StickerName }) {
  return (
    <div className="mb-7 flex items-center gap-3 md:mb-8">
      {sticker && (
        <>
          <span className="flex md:hidden">
            <Sticker name={sticker} size={40} />
          </span>
          <span className="hidden md:flex">
            <Sticker name={sticker} size={48} />
          </span>
        </>
      )}
      <h1 className="min-w-0 text-[24px] leading-[1.35] font-semibold text-balance text-[color:var(--color-fg-neutral)] md:text-[28px]">
        {title}
      </h1>
    </div>
  );
}
