export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="mb-6 h-7 w-40 rounded bg-placeholder" />
      <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="aspect-video rounded-md bg-placeholder" />
            <div className="h-4 w-3/4 rounded bg-placeholder" />
          </div>
        ))}
      </div>
    </div>
  );
}
