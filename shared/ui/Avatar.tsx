/** SEED Avatar: round profile image with a 1px inner stroke; falls back to the name's first letter. */
export function Avatar({ src, name, size = 42 }: { src: string | null; name: string; size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-bg-neutral-weak)] text-[14px] font-semibold text-[color:var(--color-fg-neutral-muted)] after:absolute after:inset-0 after:rounded-full after:border after:border-black/[0.06] dark:after:border-white/10"
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps Vercel image optimization quota unused
        <img src={src} alt="" width={size} height={size} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
      ) : (
        name.slice(0, 1)
      )}
    </span>
  );
}
