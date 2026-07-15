export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 skeleton aspect-[16/9]" />
        <div className="grid grid-rows-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-20" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton aspect-[16/10]" />
        ))}
      </div>
    </div>
  );
}
