// components/battles/sidebar/YourBattles.jsx
"use client";

import Link from "next/link";
import { getImageUrl } from "@/lib/image";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const STATUS_COLORS = {
  waiting: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  draft: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  ongoing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
  completed: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  unavailable: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
};

const ITEMS_PER_PAGE = 2;
const AUTO_CYCLE_INTERVAL_MS = 5000; // adjust if you want faster/slower

const cardVariants = {
  initial: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: (direction) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: { duration: 0.45, ease: "easeIn" },
  }),
};

export default function YourBattles({
  filterStatus = null,
  allBattles = {},
  isLoading = false,
}) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  if (isLoading) {
    return (
      <div className="space-y-2.5">
        {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-lg border p-3 bg-card/50"
          >
            <Skeleton className="h-14 w-14 rounded-md flex-shrink-0" />
            <div className="flex-1 flex flex-col gap-2 py-0.5">
              <div className="flex items-start justify-between gap-2">
                <Skeleton className="h-4 w-[75%]" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-[85%]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const battlesArray = Object.values(allBattles).flat();

  let filteredBattles = filterStatus
    ? battlesArray.filter(
        (item) =>
          (item.battle?.status || item.status || "waiting").toLowerCase() ===
          filterStatus.toLowerCase()
      )
    : battlesArray;

  // Optional: newest first
  filteredBattles.sort((a, b) => {
    const dateA = new Date(a.createdAt || a.battle?.createdAt || 0);
    const dateB = new Date(b.createdAt || b.battle?.createdAt || 0);
    return dateB - dateA;
  });

  const totalPages = Math.ceil(filteredBattles.length / ITEMS_PER_PAGE) || 1;

  useEffect(() => {
    if (totalPages <= 1) return;

    const interval = setInterval(() => {
      setDirection(1);
      setPage((prev) => (prev + 1) % totalPages);
    }, AUTO_CYCLE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [totalPages]);

  const start = page * ITEMS_PER_PAGE;
  const visibleBattles = filteredBattles.slice(start, start + ITEMS_PER_PAGE);

  if (filteredBattles.length === 0) {
    return (
      <div className="p-4 text-center text-sm text-muted-foreground">
        No battles yet
        <br />
        <Link href="/create" className="text-primary hover:underline">
          Start one
        </Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={page}
          custom={direction}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="space-y-2.5"
        >
          {visibleBattles.map((item) => {
            const challenge = item.challenge || item;
            const battle = item.battle || {};

            const statusKey = (
              battle.status || challenge.status || "waiting"
            ).toLowerCase();
            const statusClass =
              STATUS_COLORS[statusKey] || STATUS_COLORS["waiting"];

            const imgSrc = getImageUrl(
              battle.opponentImage ||
                challenge.challengeImage ||
                "/images/default-battle-placeholder.png"
            );

            return (
              <Link
                key={challenge._id}
                href={`/battles/${challenge._id}`}
                className="group flex gap-3 rounded-lg border p-3 hover:bg-accent/60 dark:hover:bg-zinc-800/60 transition"
              >
                <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                  <img
                    src={imgSrc}
                    alt={challenge.title || "Battle preview"}
                    className="object-cover h-full w-full"
                    onError={(e) => {
                      e.currentTarget.src = "/images/default-battle-placeholder.png";
                    }}
                  />
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-medium text-sm leading-tight line-clamp-1 flex-1">
                      {challenge.title}
                    </div>
                    <span
                      className={`inline-flex px-2.5 py-0.5 text-[10px] font-medium rounded-full shrink-0 ${statusClass}`}
                    >
                      {statusKey.charAt(0).toUpperCase() + statusKey.slice(1)}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground leading-snug line-clamp-2">
                    {challenge.description}
                  </div>
                </div>
              </Link>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}