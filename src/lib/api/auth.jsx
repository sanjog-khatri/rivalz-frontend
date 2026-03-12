// lib/api/auth.js
"use client";

import { apiBaseUrl } from "@/lib/config";

export async function registerUserApi(formData) {
  try {
    const response = await fetch(`${apiBaseUrl}/users/register`, {
      method: "POST",
      body: formData,           // FormData – no headers needed
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || `Registration failed (${response.status})`);
    }

    return await response.json();
  } catch (err) {
    throw err;
  }
}

export async function loginUserApi(credentials) {
  try {
    const response = await fetch(`${apiBaseUrl}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || `Login failed (${response.status})`);
    }

    return await response.json();
  } catch (err) {
    throw err;
  }
}

// Update profile (bio, username, avatar)
export const updateUserProfileApi = async (authFetch, data) => {
  try {
    const isFormData = data instanceof FormData;

    const response = await authFetch("/users/update-profile", {
      method: "PATCH",
      body: isFormData ? data : JSON.stringify(data),
    });

    if (!response) return null;

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || `Profile update failed (${response.status})`);
    }

    return await response.json();
  } catch (err) {
    throw err;
  }
};