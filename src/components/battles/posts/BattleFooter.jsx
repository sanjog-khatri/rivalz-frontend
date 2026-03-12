// components/battles/posts/BattleFooter.jsx
"use client";

import { MessageCircle, Share2 } from "lucide-react";

export default function BattleFooter({ topComment, battle, isWaiting = false }) {
  return (
    <div className="px-4 py-4 text-sm border-t border-zinc-200 dark:border-zinc-800">
      {/* Top comment (if exists) */}
      {topComment && (
        <p className="mb-3 truncate leading-snug">
          <span className="font-semibold">{topComment.user}</span>{" "}
          {topComment.text}
        </p>
      )}

      {/* Action row – icons on the left */}
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors">
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs font-medium">Comment</span>
        </button>

        <button className="flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors">
          <Share2 className="h-5 w-5" />
          <span className="text-xs font-medium">Share</span>
        </button>
      </div>

      {/* "View all comments" link – only if there is a top comment */}
      {topComment && (
        <button className="mt-2 text-xs text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300 hover:underline">
          View all comments
        </button>
      )}
    </div>
  );
}