import { Sticker, type StickerName } from "./Sticker";

/** Page title in the docs-site style: large title with a category sticker, no subtitle. */
export function PageHeading({ title, sticker }: { title: string; sticker?: StickerName }) {
  return (
    <div className="mb-10 flex items-center gap-4 md:mb-14 md:gap-5">
      {sticker && (
        <>
          <span className="flex md:hidden">
            <Sticker name={sticker} size={64} />
          </span>
          <span className="hidden md:flex">
            <Sticker name={sticker} size={84} />
          </span>
        </>
      )}
      <h1 className="min-w-0 text-[36px] leading-[1.2] font-semibold text-balance text-[color:var(--color-fg-neutral)] md:text-[52px]">
        {title}
      </h1>
    </div>
  );
}
