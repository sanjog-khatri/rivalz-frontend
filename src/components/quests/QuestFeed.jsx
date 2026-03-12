// components/quests/QuestFeed.jsx
"use client";

import { useState, useEffect } from "react";
import QuestPost from "./QuestPost";
import QuestPostSkeleton from "./QuestPostSkeleton"; 
import { useQuestApi } from "@/lib/api/quest";

export default function QuestFeed({ categoryFilter }) {
  const { getWaitingChallenges } = useQuestApi();

  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadQuests = async () => {
    try {
      setLoading(true);

      const filters = {};
      if (categoryFilter) {
        filters.category = categoryFilter;
      }

      const res = await getWaitingChallenges(categoryFilter);

      if (!res.success) {
        throw new Error(res.message || "Failed to load quests");
      }

      let challenges = res.challenges || [];

      // if (categoryFilter && categoryFilter !== "All") {
      //   challenges = challenges.filter(
      //     (q) =>
      //       q.category &&
      //       q.category.toLowerCase().trim() ===
      //         categoryFilter.toLowerCase().trim(),
      //   );
      // }

      setQuests(challenges);
    } catch (err) {
      setError(err.message || "Failed to load open quests");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuests();
  }, [categoryFilter]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
        {[...Array(6)].map(
          (
            _,
            i, // 6 looks good on desktop
          ) => (
            <QuestPostSkeleton key={i} />
          ),
        )}
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-12 text-destructive">{error}</div>;
  }

  if (quests.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg">No open quests right now</p>
        <p className="mt-2">Be the first to create one!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
      {quests.map((quest) => (
        <QuestPost key={quest._id} quest={quest} onAccepted={loadQuests} />
      ))}
    </div>
  );
}
