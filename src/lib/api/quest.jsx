"use client";

import { useAuthFetch } from "@/lib/config";
import { useCallback } from "react";

export const useQuestApi = () => {
  const authFetch = useAuthFetch();

const getWaitingChallenges = useCallback(
  async (category) => {
    const url =
      category && category !== "All"
        ? `/challenges/waiting?category=${category}`
        : "/challenges/waiting";

    const res = await authFetch(url);

    if (!res) return { success: false, message: "Unauthorized" };

    const data = await res.json();
    return { success: res.ok, challenges: data, message: data.message };
  },
  [authFetch]
);


  const acceptChallenge = useCallback(
    async (challengeId) => {
      const res = await authFetch(`/challenges/${challengeId}/accept`, {
        method: "POST",
      });

      if (!res) {
        return { success: false, message: "Unauthorized" };
      }

      const data = await res.json();

      return {
        success: res.ok,
        data,
        message: data.message,
      };
    },
    [authFetch],
  );

  return {
    getWaitingChallenges,
    acceptChallenge,
  };
};
