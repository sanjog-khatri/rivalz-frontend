"use client";

import { useAuthFetch } from "@/lib/config";
import { useCallback } from "react";

export const useCategoryApi = () => {
  const authFetch = useAuthFetch();

  const getCategories = useCallback(async () => {
    const res = await authFetch("/categories/get");

    if (!res) {
      return { success: false, message: "Unauthorized" };
    }

    const data = await res.json();

    return {
      success: res.ok,
      categories: data.categories || [],
      message: data.message || "",
    };
  }, [authFetch]);

  return {
    getCategories,
  };
};