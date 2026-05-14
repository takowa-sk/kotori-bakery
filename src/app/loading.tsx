export default function Loading() {
  return (
    <div className="bg-base">
      {/* Hero skeleton */}
      <div className="relative h-screen w-full overflow-hidden bg-base-sub animate-pulse" />

      {/* Section header + content skeleton */}
      <div className="max-w-default mx-auto px-6 py-24 md:py-32 space-y-12">
        <div className="space-y-4">
          <div className="h-3 w-32 bg-base-sub rounded-button animate-pulse" />
          <div className="h-10 w-64 bg-base-sub rounded-button animate-pulse" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-4">
            <div className="h-4 bg-base-sub rounded-button animate-pulse" />
            <div className="h-4 bg-base-sub rounded-button animate-pulse w-11/12" />
            <div className="h-4 bg-base-sub rounded-button animate-pulse w-10/12" />
            <div className="h-4 bg-base-sub rounded-button animate-pulse w-11/12" />
          </div>
          <div className="aspect-[4/5] bg-base-sub rounded-button animate-pulse" />
        </div>
      </div>
    </div>
  );
}
