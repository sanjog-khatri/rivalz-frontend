// components/battles/posts/BattleMedia.jsx
"use client";

import { cn } from "@/lib/utils";

export default function BattleMedia({
  src,
  alt,
  username,
  isLeft = true,
  isPlaceholder = false,
}) {
  return (
    <div className="relative aspect-square overflow-hidden group">
      <img
        src={src}
        alt={alt}
        className={cn(
          "h-full w-full object-cover transition-transform group-hover:scale-105",
          isPlaceholder && "opacity-60 blur-[1px]"
        )}
      />

      {/* Username badge */}
      {username && (
        <div
          className={cn(
            "absolute bottom-3 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm",
            isLeft
              ? "left-3 bg-gradient-to-r from-blue-600/90 to-indigo-600/90 text-white"
              : "right-3 bg-gradient-to-r from-purple-600/90 to-pink-600/90 text-white"
          )}
        >
          {username}
        </div>
      )}

      {/* Optional placeholder overlay in draft mode */}
      {isPlaceholder && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white text-sm font-medium">
          Waiting for upload
        </div>
      )}
    </div>
  );
}