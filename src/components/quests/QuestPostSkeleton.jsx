// components/quests/QuestPostSkeleton.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function QuestPostSkeleton() {
  return (
    <div className="rounded-2xl border bg-card overflow-hidden shadow-sm w-full">
      {/* Header – avatar + text */}
      <div className="flex items-center gap-4 px-6 py-5">
        <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
        <div className="flex-1 min-w-0 space-y-2">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>

      {/* Image area */}
      <div className="h-80 bg-muted relative">
        <Skeleton className="absolute inset-0" />
      </div>

      {/* Content area */}
      <div className="px-6 py-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-7 w-4/5" /> {/* title */}
            <Skeleton className="h-5 w-3/5" />
          </div>
          <Skeleton className="h-8 w-20 rounded-full" /> {/* category badge */}
        </div>

        {/* Description lines */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        {/* Big button area */}
        <Skeleton className="h-14 w-full rounded-lg" />
      </div>
    </div>
  );
}