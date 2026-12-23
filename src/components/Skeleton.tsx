/** Placeholder blocks sized to the content they stand in for, so nothing jumps when it arrives. */
export function CardGridSkeleton({ count = 8, label = "Loading references" }: { count?: number; label?: string }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <div className="skeleton aspect-[4/5] rounded-xl" />
          <div className="skeleton mt-3 h-4 w-3/4" />
          <div className="skeleton mt-2 h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-shell px-4 py-12 sm:px-6">
      <div className="skeleton h-4 w-32" />
      <div className="skeleton mt-4 h-12 w-full max-w-lg" />
      <div className="skeleton mt-4 mb-12 h-6 w-full max-w-xl" />
      <CardGridSkeleton label={label} />
    </div>
  );
}
