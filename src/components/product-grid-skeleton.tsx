export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/5] rounded-sm bg-mist" />
          <div className="mt-3.5 h-4 w-3/4 rounded bg-mist" />
          <div className="mt-2 h-3 w-1/2 rounded bg-mist" />
        </div>
      ))}
    </div>
  );
}
