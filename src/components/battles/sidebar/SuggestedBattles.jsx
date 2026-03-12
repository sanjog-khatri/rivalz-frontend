// components/battles/sidebar/SuggestedBattles.jsx
"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getImageUrl } from "@/lib/image";
import { useQuestApi } from "@/lib/api/quest";

const ITEMS_PER_PAGE = 2;
const AUTO_CYCLE_INTERVAL_MS = 5000;

export default function SuggestedBattles({ category = "All", isLoading: externalLoading = false }) {
  const { getWaitingChallenges, acceptChallenge } = useQuestApi();

  const [allChallenges, setAllChallenges] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState(null);

  const isLoading = externalLoading || loading;
  const intervalRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const fetchChallenges = async () => {
      setLoading(true);
      const response = await getWaitingChallenges(category);

      if (!mounted) return;

      if (response.success) {
        const sorted = (response.challenges || []).sort((a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
        );
        setAllChallenges(sorted);
        setCurrentIndex(0);
      } else {
        console.error("Failed to load suggested battles:", response.message);
        setAllChallenges([]);
      }

      setLoading(false);
    };

    fetchChallenges();

    return () => {
      mounted = false;
    };
  }, [category]);

  // Auto-cycle every X seconds (only if more items than visible)
  useEffect(() => {
    if (isLoading || allChallenges.length <= ITEMS_PER_PAGE) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + ITEMS_PER_PAGE) % allChallenges.length);
    }, AUTO_CYCLE_INTERVAL_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isLoading, allChallenges.length]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const visibleChallenges = useMemo(() => {
    if (allChallenges.length === 0) return [];

    const start = currentIndex;
    let end = start + ITEMS_PER_PAGE;

    if (end > allChallenges.length) {
      const remaining = allChallenges.slice(start);
      const needed = ITEMS_PER_PAGE - remaining.length;
      const fromStart = allChallenges.slice(0, needed);
      return [...remaining, ...fromStart];
    }

    return allChallenges.slice(start, end);
  }, [allChallenges, currentIndex]);

  const handleAccept = async (challengeId) => {
    setAcceptingId(challengeId);

    const response = await acceptChallenge(challengeId);

    setAcceptingId(null);

    if (response.success) {
      setAllChallenges((prev) => {
        const filtered = prev.filter((c) => c._id !== challengeId);

        let newIndex = currentIndex;
        if (filtered.length > 0) {
          if (newIndex >= filtered.length) {
            newIndex = 0;
          }
        } else {
          newIndex = 0;
        }

        setCurrentIndex(newIndex);
        return filtered;
      });
    } else {
      console.error("Accept failed:", response.message);
    }
  };

  // ────────────────────────────────────────────────
  //   Animation config — exactly matching YourBattles
  // ────────────────────────────────────────────────

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.95 },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  // ────────────────────────────────────────────────

  if (isLoading) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Suggested Battles
        </h3>
        <div className="space-y-3">
          {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-card/50">
              <Skeleton className="w-12 h-12 rounded-md flex-shrink-0" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-3/5" />
              </div>
              <Button size="sm" variant="outline" disabled className="opacity-50 cursor-not-allowed">
                Accept
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (allChallenges.length === 0) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Suggested Battles
        </h3>
        <p className="text-sm text-muted-foreground py-4 text-center">
          No waiting challenges right now.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-muted-foreground">
          Suggested Battles
        </h3>
        {allChallenges.length > ITEMS_PER_PAGE && (
          <span className="text-xs text-muted-foreground">
            +{allChallenges.length - ITEMS_PER_PAGE} more
          </span>
        )}
      </div>

      <motion.div
        className="space-y-3 min-h-[148px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex} // re-triggers animation when slice changes
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="space-y-3"
          >
            {visibleChallenges.map((challenge) => {
              const challengeImg = getImageUrl(challenge.challengeImage);
              const avatarImg = getImageUrl(challenge.initiator.avatar);

              return (
                <motion.div
                  key={challenge._id}
                  variants={itemVariants}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-2 rounded-md transition cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-zinc-200 dark:bg-zinc-800">
                    <img
                      src={challengeImg}
                      alt={challenge.title}
                      className="w-full h-full object-cover"
                      loading="eager"
                      width={48}
                      height={48}
                      onError={(e) => {
                        e.currentTarget.src = getImageUrl("/images/fallback-challenge.jpg");
                      }}
                    />
                  </div>

                  <div className="flex-1 flex flex-col text-sm min-w-0">
                    <span className="font-medium line-clamp-1">{challenge.title}</span>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      <Avatar className="w-5 h-5 flex-shrink-0">
                        <img
                          src={avatarImg}
                          alt={challenge.initiator.username}
                          className="object-cover"
                          loading="eager"
                          width={20}
                          height={20}
                          onError={(e) => {
                            e.currentTarget.src = getImageUrl("/avatars/default.png");
                          }}
                        />
                      </Avatar>
                      <span className="truncate max-w-[110px]">
                        {challenge.initiator.username}
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="truncate">{challenge.category}</span>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAccept(challenge._id);
                    }}
                    disabled={acceptingId === challenge._id}
                    className={acceptingId === challenge._id ? "opacity-70" : ""}
                  >
                    {acceptingId === challenge._id ? "Accepting..." : "Accept"}
                  </Button>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}