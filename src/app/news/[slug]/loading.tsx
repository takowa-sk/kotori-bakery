export default function Loading() {
  return (
    <div className="pt-32 pb-24 md:pb-32 bg-base">
      <div className="max-w-default mx-auto px-6">
        {/* Breadcrumb skeleton */}
        <div className="flex gap-2 mb-8 md:mb-12">
          <div className="h-3 w-12 bg-base-sub rounded-button animate-pulse" />
          <div className="h-3 w-3 bg-base-sub rounded-button animate-pulse" />
          <div className="h-3 w-16 bg-base-sub rounded-button animate-pulse" />
        </div>

        <article className="max-w-narrow mx-auto">
          <header className="mb-12 space-y-6">
            {/* Date + category */}
            <div className="flex items-center gap-4">
              <div className="h-3 w-24 bg-base-sub rounded-button animate-pulse" />
              <div className="h-5 w-16 bg-base-sub rounded-button animate-pulse" />
            </div>
            {/* Title (2 lines) */}
            <div className="space-y-3">
              <div className="h-8 md:h-12 bg-base-sub rounded-button animate-pulse" />
              <div className="h-8 md:h-12 bg-base-sub rounded-button animate-pulse w-5/6" />
            </div>
          </header>

          {/* Hero image skeleton */}
          <div className="relative aspect-[16/9] mb-12 bg-base-sub rounded-button animate-pulse" />

          {/* Body paragraphs skeleton */}
          <div className="space-y-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-3">
                <div className="h-4 bg-base-sub rounded-button animate-pulse" />
                <div className="h-4 bg-base-sub rounded-button animate-pulse w-11/12" />
                <div className="h-4 bg-base-sub rounded-button animate-pulse w-10/12" />
                <div className="h-4 bg-base-sub rounded-button animate-pulse w-9/12" />
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
