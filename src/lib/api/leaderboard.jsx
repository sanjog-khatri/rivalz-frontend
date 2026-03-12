"use client";

import { useAuthFetch } from "@/lib/config";
import { useCallback } from "react";

export const useUsersApi = () => {
  const authFetch = useAuthFetch();

  // Get single user by ID
  const getUserById = useCallback(async (id) => {
    const res = await authFetch(`/users/${id}`);
    if (!res) return { success: false, message: "Unauthorized" };
    const data = await res.json();
    return { success: res.ok, user: data.user, message: data.message };
  }, [authFetch]);

  const getLeaderboard = useCallback(async () => {
    const res = await authFetch("/users/leaderboard");
    if (!res) return { success: false, message: "Unauthorized" };
    const data = await res.json();
    return {
      success: res.ok,
      topUsers: data.topUsers || [],
      otherUsers: data.otherUsers || [],
      loggedInUser: data.loggedInUser || null,
      message: data.message,
    };
  }, [authFetch]);

  // Fetch faction leaderboard
  const getFactionLeaderboard = useCallback(async () => {
    const res = await authFetch("/users/factions/leaderboard");
    if (!res) return { success: false, message: "Unauthorized" };

    const data = await res.json();

    return {
      success: res.ok && data.success === true,
      leaderboard: data.leaderboard || [],
      factions: data.factions || [],
      message: data.message || (res.ok ? undefined : "Failed to fetch faction leaderboard"),
    };
  }, [authFetch]);

  return {
    getUserById,
    getLeaderboard,
    getFactionLeaderboard,
  };
};
