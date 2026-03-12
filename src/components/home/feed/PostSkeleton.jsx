// components/posts/PostSkeleton.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function PostSkeleton() {
  return (
    <div className="rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex">
            {/* Two overlapping avatars */}
            <Skeleton 
              className="h-10 w-10 rounded-full z-10 animate-pulse" 
              style={{ animationDuration: "1.6s" }} 
            />
            <Skeleton 
              className="h-10 w-10 rounded-full -ml-3 border-2 border-white dark:border-zinc-900 animate-pulse" 
              style={{ animationDuration: "1.6s" }} 
            />
          </div>
          <div className="space-y-1.5">
            <Skeleton 
              className="h-5 w-40 animate-pulse" 
              style={{ animationDuration: "1.6s" }} 
            /> {/* username vs username */}
          </div>
        </div>
        <Skeleton 
          className="h-8 w-8 rounded-full animate-pulse" 
          style={{ animationDuration: "1.6s" }} 
        /> {/* more button */}
      </div>

      {/* Media grid - two side-by-side placeholders */}
      <div className="grid grid-cols-2 gap-px bg-zinc-200 dark:bg-zinc-800">
        <Skeleton 
          className="aspect-square w-full animate-pulse" 
          style={{ animationDuration: "1.6s" }} 
        />
        <Skeleton 
          className="aspect-square w-full animate-pulse" 
          style={{ animationDuration: "1.6s" }} 
        />
      </div>

      {/* Footer / caption area */}
      <div className="px-4 py-4 space-y-3 border-t border-zinc-200 dark:border-zinc-800">
        {/* Title & category */}
        <div className="space-y-1.5">
          <Skeleton 
            className="h-5 w-3/4 animate-pulse" 
            style={{ animationDuration: "1.6s" }} 
          />
          <Skeleton 
            className="h-3 w-24 animate-pulse" 
            style={{ animationDuration: "1.6s" }} 
          /> {/* category */}
        </div>

        {/* Description lines */}
        <div className="space-y-1.5">
          <Skeleton 
            className="h-4 w-full animate-pulse" 
            style={{ animationDuration: "1.6s" }} 
          />
          <Skeleton 
            className="h-4 w-full animate-pulse" 
            style={{ animationDuration: "1.6s" }} 
          />
          <Skeleton 
            className="h-4 w-2/3 animate-pulse" 
            style={{ animationDuration: "1.6s" }} 
          />
        </div>

        {/* Vote stats */}
        <Skeleton 
          className="h-3.5 w-32 animate-pulse" 
          style={{ animationDuration: "1.6s" }} 
        />

        {/* Actions + ends at */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-6">
            <Skeleton 
              className="h-5 w-20 animate-pulse" 
              style={{ animationDuration: "1.6s" }} 
            />
            <Skeleton 
              className="h-5 w-16 animate-pulse" 
              style={{ animationDuration: "1.6s" }} 
            />
          </div>
          <Skeleton 
            className="h-3.5 w-28 animate-pulse" 
            style={{ animationDuration: "1.6s" }} 
          />
        </div>
      </div>
    </div>
  );
}