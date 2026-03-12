// components/battles/posts/BattleHeader.jsx
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { MoreVertical, Trash2 } from "lucide-react";
import { getImageUrl } from "@/lib/image";

export default function BattleHeader({ battle, isWaiting = false, onCancel }) {
  const canCancel = !!onCancel;

  // Normalize status
  const status = (battle.status || "unknown").toLowerCase();

  const statusClasses = {
    waiting: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    draft: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
    ongoing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    completed: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    unavailable: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
    unknown: "bg-zinc-100 text-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300",
  };

  // Determine display name
  let displayName = battle.initiator?.username || "Unknown";

  if (!isWaiting && battle.opponent) {
    displayName = `${battle.initiator?.username || "Player"} vs ${battle.opponent?.username || "Opponent"}`;
  }

  if (battle.status === "draft") {
    displayName = `${battle.initiator?.username || "Player"} vs ${battle.opponent?.username || "Opponent"} (Draft)`;
  }

  return (
    <div className="flex items-center justify-between gap-3 p-4 border-b border-zinc-200 dark:border-zinc-800">
      {/* Avatars + names */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center">
          {/* Initiator avatar */}
          {battle.initiator && (
            <Avatar className="z-10 h-10 w-10 ring-2 ring-background">
              <AvatarImage src={getImageUrl(battle.initiator.avatar)} alt={battle.initiator.username} />
              <AvatarFallback>{battle.initiator.username?.[0]?.toUpperCase() || "?"}</AvatarFallback>
            </Avatar>
          )}

          {/* Opponent avatar - shown for draft/ongoing/completed */}
          {battle.opponent && !isWaiting && (
            <Avatar className="-ml-4 border-2 border-white dark:border-zinc-900 h-10 w-10 z-0">
              <AvatarImage src={getImageUrl(battle.opponent.avatar)} alt={battle.opponent.username} />
              <AvatarFallback>{battle.opponent.username?.[0]?.toUpperCase() || "?"}</AvatarFallback>
            </Avatar>
          )}
        </div>

        {/* Names & date */}
        <div>
          <div className="font-semibold text-base leading-tight">
            {displayName}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            {battle.createdAt
              ? new Date(battle.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : battle.acceptedAt
              ? new Date(battle.acceptedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "Date unknown"}
          </div>
        </div>
      </div>

      {/* Status badge + menu */}
      <div className="flex items-center gap-3">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusClasses[status] || statusClasses.unknown}`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-48 p-1">
            {canCancel && (
              <button
                onClick={onCancel}
                className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-md flex items-center gap-2 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Cancel Challenge
              </button>
            )}

            <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors">
              Report
            </button>

            <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md transition-colors">
              Hide
            </button>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}