import { Sticker, type StickerName } from "./Sticker";

/** Page title in the docs-site style: large title with a category sticker, no subtitle. */
export function PageHeading({ title, sticker }: { title: string; sticker?: StickerName }) {
  return (
    <div className="mb-8 flex items-center gap-3 md:mb-10 md:gap-4">
      {sticker && (
        <>
          <span className="flex md:hidden">
            <Sticker name={sticker} size={48} />
          </span>
          <span className="hidden md:flex">
            <Sticker name={sticker} size={60} />
          </span>
        </>
      )}
      <h1 className="min-w-0 text-[26px] leading-[1.3] font-semibold text-balance text-[color:var(--color-fg-neutral)] md:text-[34px]">
        {title}
      </h1>
    </div>
  );
}
