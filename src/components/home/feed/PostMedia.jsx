// components/PostMedia.jsx
"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { getImageUrl } from "@/lib/image";

export default function PostMedia({
  side,
  media,
  voted,
  onVote,
  submitting,
  username,
  showUsername = false,
}) {
  const isSelected = voted === side;
  const hasVoted = voted !== null;

  const imageSrc = media.type === "image" ? getImageUrl(media.src) : media.src;

  return (
    <div
      className={cn(
        "relative aspect-square overflow-hidden bg-black/5 dark:bg-black/20",
        hasVoted && !isSelected && "opacity-70",
        isSelected && "ring-2 ring-pink-500/60 ring-inset"
      )}
    >
      {media.type === "image" ? (
        <img
          src={imageSrc}
          alt={`Media ${side}${username ? ` by @${username}` : ""}`}
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : (
        <video
          src={media.src}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
        />
      )}

      {showUsername && username && (
        <div className="absolute top-3 left-3 z-10">
          <span className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            @{username}
          </span>
        </div>
      )}

      {/* Heart button */}
      <button
        onClick={() => onVote(side)}
        disabled={submitting}
        className={cn(
          "group absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full",
          "bg-black/50 text-white backdrop-blur-md transition-all",
          "hover:bg-black/70 hover:scale-110 active:scale-95",
          isSelected && "bg-pink-600/90 hover:bg-pink-700",
          submitting && "opacity-50 cursor-wait"
        )}
      >
        <Heart
          className={cn(
            "h-6 w-6 transition-all",
            isSelected ? "fill-white stroke-white" : "fill-none stroke-white"
          )}
        />
      </button>
    </div>
  );
}