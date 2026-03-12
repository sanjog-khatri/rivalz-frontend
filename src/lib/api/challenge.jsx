"use client";

import { useState, useCallback } from "react";
import { useAuthFetch } from "@/lib/config";

export const useChallengesApi = () => {
  const authFetch = useAuthFetch();
  const [loading, setLoading] = useState(false);

  const getAllUserBattles = useCallback(
    async () => {
      try {
        setLoading(true);
        const res = await authFetch("/challenges/allbattles");
        const data = await res.json();
        setLoading(false);
        return data;
      } catch (err) {
        console.error("getAllUserBattles error:", err);
        setLoading(false);
        return { success: false, battles: [] };
      }
    },
    [authFetch] // memoized
  );

  return { getAllUserBattles, loading };
};