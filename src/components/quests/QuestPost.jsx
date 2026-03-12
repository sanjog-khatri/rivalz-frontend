"use client";

import { useState } from "react";
import { useQuestApi } from "@/lib/api/quest";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getImageUrl } from "@/lib/image";

export default function QuestPost({ quest, onAccepted }) {
  const { acceptChallenge } = useQuestApi();

  const [accepting, setAccepting] = useState(false);
  const [error, setError] = useState(null);

  const handleAccept = async () => {
    setAccepting(true);
    setError(null);

    try {
      const res = await acceptChallenge(quest._id);

      if (!res.success)
        throw new Error(res.message || "Failed to accept challenge");

      onAccepted?.();
    } catch (err) {
      setError(err.message || "Failed to accept challenge");
      console.error(err);
    } finally {
      setAccepting(false);
    }
  };

  return (
    <div className="rounded-2xl border bg-card overflow-hidden shadow-sm w-full flex flex-col">
      
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-5">
        <Avatar className="h-12 w-12 flex-shrink-0">
          <AvatarImage
            src={getImageUrl(quest.initiator?.avatar)}
            alt={quest.initiator?.username || "Initiator"}
          />
          <AvatarFallback>
            {quest.initiator?.username?.[0]?.toUpperCase() || "?"}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="text-base font-medium truncate">
            @{quest.initiator?.username || "Unknown"}
          </div>
          <div className="text-sm text-muted-foreground">
            started a quest
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="h-64 bg-muted relative">
        {quest.challengeImage ? (
          <img
            src={getImageUrl(quest.challengeImage)}
            alt={quest.title || "Challenge"}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-lg">
            No image yet
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-6 py-6 flex flex-col flex-1">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-semibold text-xl leading-tight flex-1 line-clamp-2">
              {quest.title}
            </h3>

            <Badge
              variant="secondary"
              className="text-sm px-4 py-1.5 flex-shrink-0 mt-1"
            >
              {quest.category}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-3 min-h-[60px]">
            {quest.description}
          </p>
        </div>

        {error && (
          <p className="text-sm text-destructive mt-3">
            {error}
          </p>
        )}

        <Button
          onClick={handleAccept}
          disabled={accepting}
          size="lg"
          className="w-full py-6 text-base mt-auto"
        >
          {accepting ? "Accepting..." : "Accept Quest"}
        </Button>
      </div>
    </div>
  );
}