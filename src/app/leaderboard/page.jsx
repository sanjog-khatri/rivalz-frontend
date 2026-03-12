"use client";

import LeaderboardSidebar from "@/components/leaderboard/LeaderboardSidebar";
import MainLeaderboard from "@/components/leaderboard/MainLeaderboard";
import { useState } from "react";

export default function LeaderboardPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto flex w-full max-w-6xl gap-8 px-4 py-6">
        {/* Main Leaderboard */}
        <section className="flex-1 max-w-[640px] flex flex-col gap-6">
          <MainLeaderboard category={selectedCategory} />
        </section>

        {/* Sidebar */}
        <LeaderboardSidebar onSelectCategory={setSelectedCategory} />
      </div>
    </div>
  );
}
