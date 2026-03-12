"use client";

import { useEffect, useState } from "react";
import { useChallengesApi } from "@/lib/api/challenge";

export default function ProfileBattlesGrid({ token }) {
  const { getAllUserBattles, loading } = useChallengesApi();
  const [battles, setBattles] = useState([]);

  useEffect(() => {
    const fetchBattles = async () => {
      const data = await getAllUserBattles(token);
      if (data) {
        // Merge all statuses into a single array
        const allBattles = [
          ...(data.draft || []),
          ...(data.ongoing || []),
          ...(data.completed || []),
          ...(data.waiting || []),
          ...(data.unavailable || []),
        ];
        setBattles(allBattles);
      }
    };

    fetchBattles();
  }, [token]);

  if (loading) return <p>Loading battles...</p>;
  if (!battles.length) return <p>No battles found.</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {battles.map((battle) => (
        <div
          key={battle._id}
          className="relative group rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-800"
        >
          <div className="grid grid-cols-2">
            <img
              src={battle.challengeImage}
              alt=""
              className="h-40 w-full object-cover"
            />
            <img
              src={battle.opponentImage || "/avatars/default-1.png"}
              alt=""
              className="h-40 w-full object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
            <span className="text-sm font-semibold text-white">
              {battle.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}