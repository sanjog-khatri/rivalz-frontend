"use client";
import { useState, useEffect } from "react";
import { Avatar } from "@/components/ui/avatar";
import { getImageUrl } from "@/lib/image";
import { useUsersApi } from "@/lib/api/leaderboard";

export default function MainLeaderboard() {
  const { getLeaderboard } = useUsersApi();
  const [topUsers, setTopUsers] = useState([]);
  const [otherUsers, setOtherUsers] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  let isMounted = true; // prevent state update after unmount

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await getLeaderboard();
      if (!res.success) return;

      if (!isMounted) return;

      setTopUsers(res.topUsers || []);
      setOtherUsers(res.otherUsers || []);
      setLoggedInUser(res.loggedInUser || null);
    } catch (err) {
      if (isMounted) console.error("Leaderboard load error:", err);
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  loadLeaderboard();

  return () => {
    isMounted = false; // cleanup
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []); // only run once

  if (loading) {
    return (
      <div className="flex flex-col gap-8 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center">
          Leaderboard
        </h2>
        <div className="flex justify-center items-end gap-10 sm:gap-20 h-56 sm:h-64">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center animate-pulse"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-muted rounded-full mb-3" />
              <div className="w-20 sm:w-28 h-32 sm:h-40 bg-muted rounded-t-xl" />
              <div className="mt-3 w-16 h-4 bg-muted rounded" />
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 bg-muted/60 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!topUsers.length && !otherUsers.length && !loggedInUser) return null;

  // Podium order: 2nd, 1st, 3rd visually
  const podiumOrder = [topUsers[1], topUsers[0], topUsers[2]];

  return (
    <div className="flex flex-col gap-8 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center text-white">
        Leaderboard
      </h2>

      {/* Podium */}
      <div className="flex justify-center items-end gap-10 sm:gap-20 h-56 sm:h-64">
        {podiumOrder.map((user, idx) => {
          if (!user) return <div key={idx} className="flex-1 max-w-[120px]" />;

          const isCenter = idx === 1;
          const heights = isCenter ? 150 : idx === 0 ? 120 : 100;
          const widths = isCenter ? "w-24 sm:w-32" : "w-20 sm:w-28";
          const avatarSizes = isCenter
            ? "w-24 h-24 sm:w-28 sm:h-28"
            : "w-20 h-20 sm:w-24 sm:h-24";
          const delays = ["100ms", "0ms", "200ms"];

          return (
            <div
              key={user._id}
              className="flex flex-col items-center flex-1 max-w-[140px] animate-fade-in-up"
              style={{ animationDelay: delays[idx] }}
            >
              <Avatar className={`${avatarSizes} mb-3 ring-1 ring-border/40`}>
                <img
                  src={getImageUrl(user.avatar)}
                  alt={user.username}
                  className="object-cover"
                />
              </Avatar>

              <div
                className={`${widths} rounded-t-xl bg-muted/80 flex items-end justify-center pb-3 text-xl sm:text-2xl font-semibold text-foreground/90 shadow-sm`}
                style={{ height: `${heights}px` }}
              >
                {user.position}
              </div>

              <div className="mt-3 text-center">
                <p className="font-medium text-base sm:text-lg truncate max-w-[140px]">
                  {user.username}
                </p>
                <p className="text-sm text-muted-foreground">
                  {user.points} pts • {user.level}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* List */}
      <div className="border border-border/50 rounded-xl overflow-hidden max-h-[380px] overflow-y-auto">
        {otherUsers.map((user) => (
          <div
            key={user._id}
            className={`flex items-center justify-between px-5 py-3.5 transition-colors ${
              user.position % 2 === 0
                ? "bg-background"
                : "bg-muted/30 dark:bg-muted/20"
            } hover:bg-muted/50 border-b border-border/30 last:border-b-0`}
          >
            <div className="flex items-center gap-3.5">
              <span className="w-8 text-center text-lg font-medium text-muted-foreground">
                {user.position}
              </span>
              <Avatar className="w-9 h-9 border border-border/40">
                <img src={getImageUrl(user.avatar)} alt={user.username} />
              </Avatar>
              <span className="font-medium text-base">{user.username}</span>
            </div>
            <span className="font-medium text-muted-foreground">
              {user.points} pts • {user.level}
            </span>
          </div>
        ))}
      </div>

      {/* Your position */}
      {loggedInUser && (
        <div className="flex items-center justify-between px-5 py-4 rounded-xl bg-accent/30 border border-accent/40">
          <div className="flex items-center gap-3.5">
            <span className="w-8 text-center text-lg font-medium text-muted-foreground">
              {loggedInUser.position}
            </span>
            <Avatar className="w-9 h-9 border border-border/40">
              <img
                src={getImageUrl(loggedInUser.avatar)}
                alt={loggedInUser.username}
              />
            </Avatar>
            <div>
              <span className="font-medium text-base">
                {loggedInUser.username}
              </span>
              <span className="ml-2 text-xs font-medium text-primary">
                (You)
              </span>
            </div>
          </div>
          <span className="font-medium">
            {loggedInUser.points} pts • {loggedInUser.level}
          </span>
        </div>
      )}
    </div>
  );
}