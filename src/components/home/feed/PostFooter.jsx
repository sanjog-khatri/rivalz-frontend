"use client";

import { MessageCircle, Share2 } from "lucide-react";

export default function PostFooter({ challenge, battle }) {
  return (
    <div className="px-4 py-4 space-y-3 border-t border-zinc-200 dark:border-zinc-800">
      
      {/* Challenge Info */}
      <div>
        <h3 className="text-base font-semibold">
          {challenge.title}
        </h3>

        <p className="text-xs text-zinc-500 uppercase tracking-wide mt-1">
          {challenge.category}
        </p>

        <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-2 line-clamp-2">
          {challenge.description}
        </p>
      </div>

      {/* Vote Stats */}
      <div className="text-xs text-zinc-500">
        {battle.initiatorPoints} votes · {battle.opponentPoints} votes
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 hover:text-zinc-600 dark:hover:text-zinc-300">
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm">Comment</span>
          </button>

          <button className="flex items-center gap-1 hover:text-zinc-600 dark:hover:text-zinc-300">
            <Share2 className="h-5 w-5" />
            <span className="text-sm">Share</span>
          </button>
        </div>

        {/* Voting Ends */}
        {battle.votingEndsAt && (
          <span className="text-xs text-zinc-400">
            Ends {new Date(battle.votingEndsAt).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
}