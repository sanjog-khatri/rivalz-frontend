// components/battles/posts/BattlePost.jsx
"use client";

import BattleHeader from "./BattleHeader";
import BattleMedia from "./BattleMedia";
import BattleFooter from "./BattleFooter";
import { getImageUrl } from "@/lib/image";
import DraftUploadModal from "./DraftUploadModal";
import { cn } from "@/lib/utils";

export default function BattlePost({
  battle,
  isDraft = false,
  isWaiting = false,
  onCancel,
  onAccepted,
}) {
  const hasOpponent = !!battle.opponent;
  const hasOpponentImage = !!battle.opponentImage;
  const showTwoColumns = hasOpponent && (hasOpponentImage || isDraft);

  return (
    <div className="rounded-xl border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
      {/* Header */}
      <BattleHeader battle={battle} isWaiting={isWaiting} onCancel={onCancel} />

      {/* Media grid */}
      <div
        className={cn(
          "grid gap-px bg-zinc-200 dark:bg-zinc-800",
          showTwoColumns ? "grid-cols-2" : "grid-cols-1"
        )}
      >
        <BattleMedia
          src={getImageUrl(battle.challengeImage)}
          alt={`${battle.title} - ${battle.initiator?.username || "Initiator"}`}
          username={battle.initiator?.username}
          isLeft={true}
        />

        {showTwoColumns && (
          <BattleMedia
            src={
              isDraft
                ? getImageUrl(battle.challengeImage)
                : getImageUrl(battle.opponentImage)
            }
            alt={`Opponent work - ${battle.opponent?.username || "Opponent"}`}
            username={battle.opponent?.username || "Opponent"}
            isLeft={false}
            isPlaceholder={isDraft && !battle.opponentImage}
          />
        )}
      </div>

      {/* Caption / details */}
      <div className="px-4 pt-4 pb-3">
        <h3 className="font-semibold text-base leading-tight mb-1.5">
          {battle.title}
        </h3>

        <p className="text-sm text-zinc-700 dark:text-zinc-300 line-clamp-4 mb-2.5">
          {battle.description}
        </p>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{battle.category}</span>
          <span className="opacity-60">•</span>
          <span className="capitalize">{battle.status}</span>
          {battle.votingEndsAt && battle.status === "ongoing" && (
            <>
              <span className="opacity-60">•</span>
              <span>
                Voting ends{" "}
                {new Date(battle.votingEndsAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Draft upload area */}
      {isDraft && (
        <div className="px-4 pb-5 border-t border-zinc-200 dark:border-zinc-800 pt-4">
          <DraftUploadModal battle={battle} onUploaded={onAccepted} />
        </div>
      )}

      {/* Unified footer – always show the compact version */}
      {!isDraft && (
        <BattleFooter
          topComment={battle.topComment}
          battle={battle}
          isWaiting={isWaiting}
        />
      )}
    </div>
  );
}