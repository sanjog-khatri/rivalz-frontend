// components/Post.jsx
"use client";

import { useState, useEffect } from "react";
import PostHeader from "./PostHeader";
import PostMedia from "./PostMedia";
import PostFooter from "./PostFooter";
import { useHomeApi } from "@/lib/api/home";

export default function Post({ challenge, battle: initialBattle, challengeId, battleId }) {
  const { voteBattle, getUserVote } = useHomeApi();

  const [battle, setBattle] = useState(initialBattle);
  const [votedSide, setVotedSide] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadingVote, setLoadingVote] = useState(true);

  // Fetch user's vote status + latest counts when component mounts
  useEffect(() => {
  const loadVoteStatus = async () => {
    setLoadingVote(true);
    try {
      const res = await getUserVote(challenge._id, battle._id);
      if (res.success) {
        setVotedSide(res.votedSide);
        setBattle((prev) => ({
          ...prev,
          initiatorPoints: res.initiatorPoints,
          opponentPoints: res.opponentPoints,
        }));
      }
    } catch (err) {
      console.error("Failed to load vote status", err);
    } finally {
      setLoadingVote(false);
    }
  };

  loadVoteStatus();

  const interval = setInterval(loadVoteStatus, 15000);

  return () => clearInterval(interval);
}, [challenge._id, battle._id]); // removed getUserVote

  const handleVote = async (side) => {
  if (submitting) return;
  setSubmitting(true);

  const isSameSide = votedSide === side;

  // If clicking the already voted side → remove vote (send null)
  // Otherwise → vote for this side
  const votedFor = isSameSide ? null : (
    side === "left" ? challenge.initiator._id : battle.opponent._id
  );

  try {
    const res = await voteBattle(challenge._id, battle._id, votedFor);

    if (res?.success) {
      // Update local state based on what we sent
      setVotedSide(votedFor ? side : null);

      // Update vote counts from server (safest)
      setBattle((prev) => ({
        ...prev,
        initiatorPoints: res.initiatorPoints ?? prev.initiatorPoints,
        opponentPoints: res.opponentPoints ?? prev.opponentPoints,
      }));
    }
  } catch (err) {
    console.error("Vote failed:", err);
    // You can add a toast/notification here later if you want
  } finally {
    setSubmitting(false);
  }
};

  if (loadingVote) {
    return <div className="p-4 text-center">Loading vote status...</div>;
  }

  return (
    <div className="rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
      <PostHeader 
        initiator={challenge.initiator} 
        opponent={battle.opponent}
        challengeId={challengeId}
        battleId={battleId}
      />

      <div className="grid grid-cols-2 gap-px bg-zinc-200 dark:bg-zinc-800">
        <PostMedia
          side="left"
          media={{ type: "image", src: challenge.challengeImage }}
          voted={votedSide}
          onVote={handleVote}
          submitting={submitting}
        />
        <PostMedia
          side="right"
          media={{ type: "image", src: battle.opponentImage }}
          voted={votedSide}
          onVote={handleVote}
          submitting={submitting}
        />
      </div>

      <PostFooter
        challenge={challenge}
        battle={{
          ...battle,
          initiatorPoints: battle.initiatorPoints,
          opponentPoints: battle.opponentPoints,
        }}
      />
    </div>
  );
}