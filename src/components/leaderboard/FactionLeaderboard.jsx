import { Avatar } from "@/components/ui/avatar";
import { useUsersApi } from "@/lib/api/leaderboard";
import { useEffect, useState } from "react";

const crownImages = {
  1: "https://www.vhv.rs/dpng/d/441-4416207_crown-icon-crown-emoji-hd-png-download.png", // gold
  2: "https://cdn.imgbin.com/9/16/17/imgbin-crown-computer-icons-silver-crown-mBddyFyLKdCqvSEmQ3uC8EMn0.jpg", // silver
  3: "https://cdn.creazilla.com/cliparts/7800485/bronze-crown-clipart-original.png", // bronze
};

export default function FactionLeaderboard() {
  const { getFactionLeaderboard } = useUsersApi();
  const [factions, setFactions] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  let mounted = true; // prevent state updates if unmounted
  const fetchLeaderboard = async () => {
    try {
      const result = await getFactionLeaderboard();
      if (mounted && result.success) setFactions(result.factions);
    } catch (err) {
      console.error("Failed to fetch faction leaderboard:", err);
    } finally {
      if (mounted) setLoading(false);
    }
  };
  fetchLeaderboard();
  return () => { mounted = false };
}, []); // ← empty array ensures it runs only once

  if (loading) return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
      <h3 className="mb-3 text-sm font-semibold dark:text-white">Faction Leaderboard</h3>
      <div className="flex flex-col gap-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center justify-between p-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 animate-pulse" />
              <div className="h-5 w-28 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
            </div>
            <div className="h-5 w-16 bg-zinc-200 dark:bg-zinc-700 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );

  if (factions.length === 0) return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md text-center text-muted-foreground">
      No factions ranked yet.
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
      <h3 className="mb-4 text-base font-semibold dark:text-white flex items-center gap-2">Faction Leaderboard</h3>
      <div className="flex flex-col gap-2">
        {factions.map((faction, index) => {
          const rank = index + 1;
          const isTop3 = rank <= 3;
          return (
            <div key={faction.id || faction._id}
              className={`flex items-center justify-between p-3 rounded-lg transition
                ${isTop3 ? "bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/20 border border-amber-200/50 dark:border-amber-800/40" 
                : "hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>
              <div className="flex items-center gap-3 flex-1">
                {isTop3 ? (
                  <img src={crownImages[rank]} alt={`${rank} crown`} className="w-8 h-8 object-contain drop-shadow-sm" />
                ) : (
                  <div className="w-8 h-8 flex items-center justify-center text-sm font-bold text-muted-foreground bg-zinc-200 dark:bg-zinc-700 rounded-full">
                    {rank}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  {faction.emblem ? (
                    <Avatar className="h-9 w-9 border border-zinc-300 dark:border-zinc-600">
                      <img src={faction.emblem} alt={faction.name} className="object-cover" />
                    </Avatar>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-400 to-gray-600" />
                  )}
                  <span className="font-medium dark:text-white truncate max-w-[180px]">{faction.name}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold dark:text-white">{faction.totalPoints?.toLocaleString() || faction.points} pts</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}