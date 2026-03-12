"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useAnimate } from "framer-motion";
import { useQuestApi } from "@/lib/api/quest";
import { getImageUrl } from "@/lib/image";
import { Avatar } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

const CARD_WIDTH = 80;          // ≈ your card width (adjust after measuring real render: includes gap indirectly)
const GAP = 12;                 // gap-3 = 12px
const CARDS_PER_VIEW = 4;       // how many visible at once
const AUTO_ADVANCE_MS = 6000;   // 6 seconds

export default function LeaderboardTabs() {
  const { getWaitingChallenges, acceptChallenge } = useQuestApi();

  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [accepting, setAccepting] = useState(false);
  const [acceptError, setAcceptError] = useState(null);

  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const [scope, animate] = useAnimate();

  const intervalRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    let aborted = false;

    const fetchChallenges = async () => {
      const start = Date.now();

      try {
        const res = await getWaitingChallenges();
        if (!aborted && res?.success) {
          setChallenges(res.challenges || []);
        }
      } catch (err) {
        console.error("Failed to fetch waiting challenges:", err);
      } finally {
        if (!aborted) {
          const elapsed = Date.now() - start;
          const delay = Math.max(0, 2000 - elapsed);
          setTimeout(() => {
            if (!aborted) setLoading(false);
          }, delay);
        }
      }
    };

    fetchChallenges();

    return () => {
      aborted = true;
    };
  }, []);

  // Auto-advance logic
  useEffect(() => {
    if (loading || challenges.length <= CARDS_PER_VIEW) return;

    const advance = () => {
      if (isPausedRef.current) return;

      const containerWidth = containerRef.current?.offsetWidth || window.innerWidth;
      const slideWidth = (CARD_WIDTH + GAP) * CARDS_PER_VIEW;
      const currentX = x.get();
      const totalContentWidth = challenges.length * (CARD_WIDTH + GAP);
      const maxOffset = -(totalContentWidth - containerWidth);

      let nextX = currentX - slideWidth;

      // Loop to beginning if we've gone past the end
      if (nextX < maxOffset - 5) { // small tolerance
        nextX = 0;
      }

      animate(x, nextX, {
        type: "spring",
        stiffness: 180,
        damping: 30,
      });
    };

    intervalRef.current = setInterval(advance, AUTO_ADVANCE_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [challenges, loading, animate, x]);

  const pause = () => { isPausedRef.current = true; };
  const resume = () => { isPausedRef.current = false; };

  const getTimeLeft = (expiresAt) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diff = expiry.getTime() - now.getTime();

    if (diff <= 0) return "Expired";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d left`;
    if (hours > 0) return `${hours}h left`;

    const minutes = Math.floor(diff / (1000 * 60));
    return `${minutes}m left`;
  };

  const handleAccept = async () => {
    if (!selectedChallenge) return;

    setAccepting(true);
    setAcceptError(null);

    try {
      const result = await acceptChallenge(selectedChallenge._id);
      if (result.success) {
        setChallenges((prev) =>
          prev.filter((c) => c._id !== selectedChallenge._id)
        );
        setSelectedChallenge(null);
      } else {
        setAcceptError(result.message || "Failed to accept challenge");
      }
    } catch (err) {
      console.error(err);
      setAcceptError("Something went wrong. Please try again.");
    } finally {
      setAccepting(false);
    }
  };

  if (loading) {
    return (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Active Challenges
        </h3>
        <div className="overflow-hidden">
          <div className="flex gap-3 pb-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="flex shrink-0 flex-col items-center gap-1.5"
                style={{ width: CARD_WIDTH }}
              >
                <Skeleton className="h-15 w-15 rounded-full bg-zinc-300 dark:bg-zinc-700 animate-shimmer" />
                <Skeleton className="h-3.5 w-16 mt-1 bg-zinc-300 dark:bg-zinc-700 rounded-sm" />
                <Skeleton className="h-3 w-10 bg-zinc-300 dark:bg-zinc-700 rounded-sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
        Active Challenges
      </h3>

      {challenges.length === 0 ? (
        <p className="text-xs text-muted-foreground py-1">
          No active challenges right now.
        </p>
      ) : (
        <div
          ref={containerRef}
          className="overflow-hidden relative"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onTouchStart={pause}
          onTouchEnd={() => setTimeout(resume, 3000)} // give user time after touch
        >
          <motion.div
            className="flex gap-3 pb-3 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{
              left: -(challenges.length * (CARD_WIDTH + GAP) - (containerRef.current?.offsetWidth || 400)),
              right: 0,
            }}
            dragElastic={0.25}
            style={{ x }}
            onDragStart={pause}
            onDragEnd={resume}
          >
            {challenges.map((challenge) => (
              <div
                key={challenge._id}
                className="flex shrink-0 flex-col items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
                style={{ width: CARD_WIDTH }}
                onClick={() => setSelectedChallenge(challenge)}
              >
                <div className="flex h-15 w-15 items-center justify-center rounded-full border-2 border-primary/60">
                  <Avatar className="h-13 w-13 shadow-sm">
                    <img
                      src={getImageUrl(challenge.challengeImage)}
                      alt={challenge.title}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </Avatar>
                </div>

                <span className="max-w-[72px] truncate text-center text-xs font-medium leading-tight">
                  {challenge.title}
                </span>

                <span className="text-[10px] text-muted-foreground font-medium">
                  {getTimeLeft(challenge.expiresAt)}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Modal */}
      <Dialog open={!!selectedChallenge} onOpenChange={(open) => !open && setSelectedChallenge(null)}>
        <DialogContent className="sm:max-w-md">
          {selectedChallenge && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedChallenge.title}</DialogTitle>
              </DialogHeader>

              <div className="flex flex-col items-center gap-4 py-4">
                <div className="relative h-32 w-32 rounded-full border-4 border-primary/30 overflow-hidden">
                  <img
                    src={getImageUrl(selectedChallenge.challengeImage)}
                    alt={selectedChallenge.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="text-center space-y-2">
                  {selectedChallenge.category && (
                    <p className="text-sm text-primary font-medium">
                      {selectedChallenge.category}
                    </p>
                  )}

                  <p className="text-sm text-muted-foreground">
                    {getTimeLeft(selectedChallenge.expiresAt)}
                  </p>

                  {selectedChallenge.description && (
                    <p className="text-sm leading-relaxed pt-2">
                      {selectedChallenge.description}
                    </p>
                  )}
                </div>
              </div>

              {acceptError && (
                <p className="text-sm text-destructive text-center">{acceptError}</p>
              )}

              <DialogFooter className="sm:justify-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedChallenge(null)}
                  disabled={accepting}
                >
                  Close
                </Button>

                <Button
                  onClick={handleAccept}
                  disabled={accepting || getTimeLeft(selectedChallenge.expiresAt) === "Expired"}
                >
                  {accepting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Accept Challenge
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}