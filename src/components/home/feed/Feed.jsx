"use client";

import { useEffect, useState } from "react";
import Post from "./Post";
import { PostSkeleton } from "./PostSkeleton";
import { useHomeApi } from "@/lib/api/home";

export default function Feed({ selectedCategory }) {
  const { getOngoingBattles } = useHomeApi();
  const [battles, setBattles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchBattles = async () => {
      setLoading(true);
      try {
        const res = await getOngoingBattles(selectedCategory);
        if (isMounted && res.success && Array.isArray(res.data)) {
          setBattles(res.data);
        } else if (isMounted) {
          setBattles([]);
        }
      } catch (err) {
        console.error("Failed to load battles", err);
        if (isMounted) setBattles([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBattles();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory]); // Only re-run when category changes

  return (
    <section className="flex-[2] max-w-[640px] overflow-y-auto">
      <div className="flex flex-col gap-6">
        {loading ? (
          <>
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
          </>
        ) : battles.length === 0 ? (
          <div className="text-center py-12 text-zinc-500">
            {selectedCategory === "All"
              ? "No ongoing battles right now..."
              : `No ongoing battles in "${selectedCategory}"...`}
          </div>
        ) : (
          // In Feed.jsx – inside the map
battles.map((challenge) =>
  challenge.battles
    .filter((battle) => battle.status === "ongoing")
    .map((battle) => (
      <div key={battle._id} className="mx-auto w-full max-w-[560px]">
        <Post 
          challenge={challenge} 
          battle={battle} 
          // Pass IDs explicitly (useful for reporting)
          challengeId={challenge._id}
          battleId={battle._id}
        />
      </div>
    ))
)
        )}
      </div>
    </section>
  );
}