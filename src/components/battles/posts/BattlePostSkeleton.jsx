// components/battles/posts/BattlePostSkeleton.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function BattlePostSkeleton() {
  return (
    <div className="rounded-xl border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
      {/* Header – avatars + name + date + status badge + menu icon */}
      <div className="flex items-center justify-between gap-3 p-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-start gap-3">
          <div className="relative flex items-center shrink-0">
            <Skeleton className="h-10 w-10 rounded-full z-10 ring-2 ring-background" />
            <Skeleton className="h-10 w-10 rounded-full -ml-4 border-2 border-white dark:border-zinc-900 z-0" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3.5 w-28" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Skeleton className="h-6 w-20 rounded-full" /> {/* status badge */}
          <Skeleton className="h-8 w-8 rounded-full" /> {/* more button */}
        </div>
      </div>

      {/* Media – two side-by-side squares */}
      <div className="grid grid-cols-2 gap-px bg-zinc-200 dark:bg-zinc-800">
        <div className="relative aspect-square overflow-hidden">
          <Skeleton className="absolute inset-0" />
          <div className="absolute bottom-3 left-3">
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden">
          <Skeleton className="absolute inset-0" />
          <div className="absolute bottom-3 right-3">
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        </div>
      </div>

      {/* Caption area */}
      <div className="px-4 pt-4 pb-5 space-y-3">
        <Skeleton className="h-5 w-4/5" /> {/* title */}

        <div className="space-y-1.5">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        <div className="flex items-center gap-3">
          <Skeleton className="h-3.5 w-16" /> {/* category */}
          <Skeleton className="h-3 w-3 rounded-full" />
          <Skeleton className="h-3.5 w-20" /> {/* status */}
          <Skeleton className="h-3 w-3 rounded-full" />
          <Skeleton className="h-3.5 w-32" /> {/* voting ends */}
        </div>
      </div>

      {/* Footer area placeholder (comments / actions) */}
      <div className="px-4 py-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3.5 w-40" />
          </div>
          <div className="flex gap-4">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-6 w-6 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}