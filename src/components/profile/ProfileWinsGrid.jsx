"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { useChallengesApi } from "@/lib/api/challenge";

export default function ProfileWinsGrid({ token, userId }) {
  const { getAllUserBattles, loading } = useChallengesApi();
  const [wins, setWins] = useState([]);

  useEffect(() => {
    const fetchWins = async () => {
      const data = await getAllUserBattles(token);
      if (data) {
        const allBattles = [
          ...(data.completed || []),
        ];

        // Filter only wins
        const userWins = allBattles.filter((battle) => {
          const isInitiator = battle.initiator?._id === userId;
          const isOpponent = battle.opponentId === userId;

          if (isInitiator && battle.initiatorPoints > battle.opponentPoints) return true;
          if (isOpponent && battle.opponentPoints > battle.initiatorPoints) return true;

          return false;
        });

        setWins(userWins);
      }
    };

    fetchWins();
  }, [token, userId]);

  if (loading) return <p>Loading wins...</p>;
  if (!wins.length) return <p>No wins yet.</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {wins.map((battle) => (
        <div
          key={battle._id}
          className="relative group rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-800"
        >
          <div className="grid grid-cols-2">
            <img
              src={battle.challengeImage}
              className="h-40 w-full object-cover"
              alt=""
            />
            <img
              src={battle.opponentImage || "/avatars/default-1.png"}
              className="h-40 w-full object-cover"
              alt=""
            />
          </div>

          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-400" />
            <span className="text-sm font-semibold text-white">{battle.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
}