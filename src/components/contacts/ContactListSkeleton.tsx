export function ContactListSkeleton() {
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
          {/* Header skeleton */}
          <div className="flex items-start justify-between border-b border-gray-100 p-4 dark:border-gray-800">
            <div className="flex items-center gap-3 flex-1">
              <div className="h-12 w-12 flex-shrink-0 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse" />
              <div className="flex-1">
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-24 mb-2 animate-pulse" />
                <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-32 animate-pulse" />
              </div>
            </div>
            <div className="h-5 w-5 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
          </div>

          {/* Content skeleton */}
          <div className="space-y-2 px-4 py-3">
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-40 animate-pulse" />
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-48 animate-pulse" />
          </div>

          {/* Tags skeleton */}
          <div className="border-t border-gray-100 px-4 py-2 dark:border-gray-800">
            <div className="flex gap-1">
              <div className="h-6 w-16 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse" />
              <div className="h-6 w-16 bg-gray-200 dark:bg-gray-800 rounded-full animate-pulse" />
            </div>
          </div>

          {/* Footer skeleton */}
          <div className="flex items-center justify-end gap-2 border-t border-gray-100 p-3 dark:border-gray-800">
            <div className="h-8 w-8 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            <div className="h-8 w-8 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  )
}
