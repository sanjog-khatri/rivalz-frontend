// app/battle/page.jsx
"use client";

import { useState, useEffect } from "react";
import BattlePost from "@/components/battles/posts/BattlePost";
import { BattlePostSkeleton } from "@/components/battles/posts/BattlePostSkeleton";
import RightSidebar from "@/components/battles/sidebar/RightSidebar";
import { useBattlesApi } from "@/lib/api/battle";

export default function BattlesPage() {
  const { getMyBattles, cancelChallenge } = useBattlesApi();

  const [battlesData, setBattlesData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchBattles = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getMyBattles();
        if (!mounted) return;
        if (!res.success) throw new Error(res.message);
        setBattlesData(res.data);
      } catch (err) {
        if (!mounted) return;
        console.error(err);
        setError(err.message || "Failed to load your battles");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    fetchBattles();
  }, []);

  const handleCancel = async (battleId) => {
    if (!confirm("Are you sure you want to cancel this challenge?")) return;
    try {
      await cancelChallenge(battleId);

      // Update local state without refetching
      const updatedData = { ...battlesData };
      Object.keys(updatedData).forEach((key) => {
        updatedData[key] = updatedData[key].filter(
          (item) => (item._id || item.challenge?._id) !== battleId
        );
      });
      setBattlesData(updatedData);

      alert("Challenge cancelled successfully");
    } catch (err) {
      alert("Failed to cancel challenge: " + (err.message || "Unknown error"));
    }
  };

  // Flatten and filter battles for main feed
  const allBattlesArray = Object.values(battlesData).flat();
  const filteredBattles = filterStatus
    ? allBattlesArray.filter((item) => item.status.toLowerCase() === filterStatus)
    : allBattlesArray;

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto flex w-full max-w-6xl gap-8 px-4 py-6">
        {/* Main feed */}
        <section className="flex-[2] max-w-[640px] overflow-y-auto flex flex-col gap-6">
          {loading ? (
            <div className="space-y-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <BattlePostSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16 text-destructive">{error}</div>
          ) : filteredBattles.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-xl font-medium mb-2">No battles yet</p>
              <p className="mb-6">
                Create a challenge or join someone else's to start battling!
              </p>
              <a
                href="/create"
                className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition"
              >
                Create Challenge
              </a>
            </div>
          ) : (
            filteredBattles.map((battle) => (
              <div key={battle._id} className="mx-auto w-full max-w-[560px]">
                <BattlePost
                  battle={battle}
                  isDraft={battle.status === "draft"}
                  isWaiting={battle.status === "waiting"}
                  onCancel={
                    battle.myRole === "initiator" && battle.status === "waiting"
                      ? () => handleCancel(battle._id)
                      : undefined
                  }
                  onAccepted={() => {
                    // Refresh after accepting/uploading
                    getMyBattles().then((res) => {
                      if (res.success) setBattlesData(res.data);
                    });
                  }}
                />
              </div>
            ))
          )}
        </section>

        {/* Sidebar */}
        <RightSidebar setFilterStatus={setFilterStatus} activeStatus={filterStatus} />
      </div>
    </div>
  );
}