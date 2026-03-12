"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

export default function TrendingCreators() {
  const [topChallenger, setTopChallenger] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchTopChallenger = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/get-top`
        );

        const data = await res.json();

        if (res.ok && mounted) {
          setTopChallenger(data.user);
        }
      } catch (err) {
        console.error("Failed to fetch top challenger:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchTopChallenger();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Top Challenger Last Week
        </h3>

        <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
          <Skeleton className="h-12 w-12 rounded-full" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-28 rounded" />
            <Skeleton className="h-3.5 w-40 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!topChallenger) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Top Challenger Last Week
        </h3>

        <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground">
          No top challenger data available
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
        Top Challenger Last Week
      </h3>

      <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={topChallenger.avatar} />
          <AvatarFallback>
            {topChallenger.username?.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">
              @{topChallenger.username}
            </span>

            <span className="rounded-md bg-accent px-2 py-0.5 text-[10px] font-medium">
              #1
            </span>
          </div>

          <p className="text-xs text-muted-foreground">
            {topChallenger.weeklyPoints} points earned last week
          </p>
        </div>
      </div>
    </div>
  );
}