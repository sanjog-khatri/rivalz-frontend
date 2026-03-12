"use client";

import { useRouter } from "next/navigation";

export const apiBaseUrl = "http://localhost:8080/api";

/**
 * Get token safely
 */
export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

/**
 * Global authenticated fetch wrapper
 */
export const useAuthFetch = () => {
  const router = useRouter();

  const authFetch = async (endpoint, options = {}) => {
    const token = getToken();

    if (!token) {
      router.push("/auth");
      return null;
    }

    const isFormData = options.body instanceof FormData;

    const res = await fetch(`${apiBaseUrl}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...options.headers,
      },
    });

    if (res.status === 401) {
      localStorage.removeItem("token");
      router.push("/auth");
      return null;
    }

    return res;
  };

  return authFetch;
};