// lib/api/battle
"use client";
import { useAuthFetch } from "@/lib/config";
import { useCallback } from "react";

export const useBattlesApi = () => {
  const authFetch = useAuthFetch();

  const getMyBattles = useCallback(async () => {
    const res = await authFetch("/challenges/my-battles");
    if (!res) return { success: false, message: "Unauthorized" };
    const data = await res.json();
    return { success: res.ok, data, message: data.message };
  }, [authFetch]);

  const getBattlesByStatus = useCallback(
    async (status) => {
      const res = await authFetch(`/challenges/my-battles/status/${status}`);
      if (!res) return { success: false, message: "Unauthorized" };
      const data = await res.json();
      return { success: res.ok, data, message: data.message };
    },
    [authFetch],
  );

  const cancelChallenge = useCallback(
    async (battleId) => {
      const res = await authFetch(`/challenges/${battleId}`, {
        method: "DELETE",
      });
      if (!res) return { success: false, message: "Unauthorized" };
      const data = await res.json();
      return { success: res.ok, data, message: data.message };
    },
    [authFetch],
  );

  const uploadBattleWork = useCallback(
    async (challengeId, battleId, file) => {
      if (!file) return { success: false, message: "No file provided" };

      const formData = new FormData();
      formData.append("image", file);

      const res = await authFetch(
        `/challenges/${challengeId}/${battleId}/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (!res) return { success: false, message: "Unauthorized" };
      const data = await res.json();
      return { success: res.ok, data, message: data.message };
    },
    [authFetch],
  );

  return {
    getMyBattles,
    getBattlesByStatus,
    cancelChallenge,
    uploadBattleWork,
  };
};
