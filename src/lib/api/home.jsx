"use client";

import { useAuthFetch } from "@/lib/config";
import { useCallback } from "react";

export const useHomeApi = () => {
  const authFetch = useAuthFetch();

  // ────────────────────────────────────────────────
  // Existing functions (unchanged)
  // ────────────────────────────────────────────────

  const getOngoingBattles = useCallback(
    async (category) => {
      const url =
        category && category !== "All"
          ? `/challenges/ongoing?category=${category}`
          : "/challenges/ongoing";

      const res = await authFetch(url);
      if (!res) return { success: false, message: "Unauthorized" };

      const data = await res.json();
      return { success: res.ok, data: data || [], message: data.message };
    },
    [authFetch]
  );

  const voteBattle = useCallback(
    async (challengeId, battleId, votedFor) => {
      const res = await authFetch(
        `/challenges/${challengeId}/${battleId}/vote`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ votedFor }),
        }
      );

      if (!res) return { success: false, message: "Unauthorized" };

      const data = await res.json();

      return {
        success: res.ok,
        data,
        message: data.message,
      };
    },
    [authFetch]
  );

  const getUserVote = useCallback(
    async (challengeId, battleId) => {
      const res = await authFetch(`/challenges/${challengeId}/${battleId}/my-vote`);
      if (!res) return { success: false };
      const data = await res.json();
      return { success: res.ok, ...data };
    },
    [authFetch]
  );

  const getTopChallenger = useCallback(async () => {
    const res = await authFetch("/users/get-top");

    if (!res) return { success: false, message: "Unauthorized" };

    const data = await res.json();

    return {
      success: res.ok,
      data: data.user,
      message: data.message,
    };
  }, [authFetch]);

  // ────────────────────────────────────────────────
  // NEW: Report functionality
  // ────────────────────────────────────────────────

  const reportContent = useCallback(
    async ({ targetType, targetId, battleId, reason, description }) => {
      if (!["battle", "challenge", "user"].includes(targetType)) {
        return { success: false, message: "Invalid target type" };
      }

      const payload = {
        targetType,
        targetId,
        reason,
        description: description?.trim() || "",
      };

      // Only include battleId when reporting a specific battle
      if (targetType === "battle" && battleId) {
        payload.battleId = battleId;
      }

      const res = await authFetch("/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res) {
        return { success: false, message: "Unauthorized or network error" };
      }

      const data = await res.json();

      return {
        success: res.ok,
        data,
        message: data.message || (res.ok ? "Report submitted successfully" : "Failed to submit report"),
      };
    },
    [authFetch]
  );

  return {
    getOngoingBattles,
    voteBattle,
    getUserVote,
    getTopChallenger,
    reportContent,          
  };
};