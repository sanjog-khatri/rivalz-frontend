"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useBattlesApi } from "@/lib/api/battle";
import { getImageUrl } from "@/lib/image";
import { Skeleton } from "@/components/ui/skeleton";
// import { cn } from "@/lib/utils"; // optional – remove if not using

export default function YourBattles() {
  const { getMyBattles } = useBattlesApi();
  const [battles, setBattles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const displayCount = 2;

  useEffect(() => {
    let mounted = true;

    const fetchBattles = async () => {
      try {
        const res = await getMyBattles();
        if (!mounted) return;

        if (res.success && res.data) {
          const flattened = Object.values(res.data).flat();
          setBattles(flattened);
        } else {
          setBattles([]);
        }
      } catch (err) {
        console.error("Failed to fetch battles:", err);
        if (mounted) setBattles([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBattles();

    return () => {
      mounted = false;
    };
  }, []);

  // Auto-cycle every 6 seconds (only if more than displayCount battles)
  useEffect(() => {
    if (battles.length <= displayCount) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + displayCount) % battles.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [battles.length]);

  // Get the slice to show right now
  const visibleBattles = battles.slice(currentIndex, currentIndex + displayCount);
  const placeholdersNeeded = displayCount - visibleBattles.length;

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

  if (loading) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Your Battles
        </h3>
        <div className="space-y-2">
          {Array.from({ length: displayCount }).map((_, i) => (
            <div key={i} className="flex gap-3 rounded-lg border p-3">
              <Skeleton className="h-12 w-12 rounded-md" />
              <div className="flex flex-col justify-center gap-1.5 flex-1">
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
        Your Battles
      </h3>

      <motion.div
        className="space-y-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {battles.length === 0 ? (
          <motion.div
            className="text-sm text-muted-foreground py-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            No battles yet
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            {/* Key changes when the slice changes → triggers exit/enter */}
            <motion.div
              key={currentIndex}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              className="space-y-2"
            >
              {visibleBattles.map((item) => {
                const challenge = item.challenge || item;
                const battle = item.battle || {};
                const status = battle.status || challenge.status || "waiting";

                const imageSrc = getImageUrl(
                  battle.opponentImage ||
                    challenge.challengeImage ||
                    "/images/default-battle-placeholder.png"
                );

                return (
                  <motion.div
                    key={challenge._id}
                    variants={itemVariants}
                    transition={{ duration: 0.4 }}
                  >
                    <Link
                      href={`/battles/${challenge._id}`}
                      className="flex gap-3 cursor-pointer rounded-lg border p-3 text-sm hover:bg-accent transition"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-md border bg-muted">
                        <img
                          src={imageSrc}
                          alt={challenge.title || "Battle"}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src =
                              "/images/default-battle-placeholder.png";
                          }}
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <div className="font-medium line-clamp-1">
                          {challenge.title}
                        </div>
                        <div className="text-xs text-muted-foreground capitalize">
                          {status}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Placeholders when < 2 */}
              {placeholdersNeeded > 0 &&
                Array.from({ length: placeholdersNeeded }).map((_, i) => (
                  <motion.div
                    key={`placeholder-${i}`}
                    variants={itemVariants}
                    className="flex gap-3 rounded-lg border p-3 text-sm opacity-40 pointer-events-none"
                  >
                    <div className="h-12 w-12 overflow-hidden rounded-md border bg-muted/50 flex items-center justify-center">
                      <span className="text-xs text-muted-foreground/70">+</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="font-medium text-muted-foreground/70">
                        Available slot
                      </div>
                      <div className="text-xs text-muted-foreground/50">
                        start a new battle
                      </div>
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </div>
  );
}