"use client";

import { useAuthFetch } from "../config";

export const useCreateChallenge = () => {
  const authFetch = useAuthFetch();

  const createChallenge = async (formData) => {
    try {
      const res = await authFetch("/challenges", {
        method: "POST",
        body: formData,
      });

      if (!res) {
        return { success: false, message: "Unauthorized" };
      }

      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.message };
      }

      return { success: true, data };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  return createChallenge;
};