/** MOZIP Skeleton: bg-disabled; Text radius 4, Box radius 8. Sized to the real element. */
export function Skeleton({ shape = "Text", className = "" }: { shape?: "Text" | "Box" | "Circle"; className?: string }) {
  const radius = shape === "Circle" ? "rounded-full" : shape === "Box" ? "rounded-[8px]" : "rounded-[4px]";
  return <div className={`bg-[var(--color-bg-disabled)] ${radius} ${className}`} />;
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-hidden className="animate-pulse">
      <Skeleton className="mb-8 h-[38px] w-48" />
      <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton shape="Box" className="aspect-video w-full" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}
