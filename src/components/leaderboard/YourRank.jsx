"use client";
import { useState, useEffect } from "react";
import { Avatar } from "@/components/ui/avatar";
import { getImageUrl } from "@/lib/image";
import { useUsersApi } from "@/lib/api/leaderboard";

// Function to decode JWT token (or use jwt-decode library)
const decodeToken = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Failed to decode token:", e);
    return null;
  }
};

export default function YourRank() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const { getUserById } = useUsersApi();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No token found. Please log in.");
          return;
        }
        const decoded = decodeToken(token);
        if (!decoded || !decoded.id) {
          setError("Invalid token. Please log in again.");
          return;
        }
        const userId = decoded.id; // Use ID from token
        const res = await getUserById(userId);
        if (!res?.success) {
          throw new Error(res.message || "Failed to fetch user");
        }
        setUser(res.user);
      } catch (err) {
        console.error("Failed to fetch logged-in user:", err);
        setError(err.message);
      }
    };
    fetchUser();
  }, []);

  if (error) {
    return (
      <div className="bg-orange-400/50 text-white p-4 rounded-xl shadow-md text-center">
        {error.includes("not found")
          ? "User not found – please log in again"
          : "Couldn't load your rank"}
      </div>
    );
  }

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="bg-orange-400 text-white p-4 rounded-xl shadow-md flex items-center gap-4">
      <Avatar className="w-12 h-12">
        <img src={getImageUrl(user.avatar)} alt={user.username} />
      </Avatar>
      <div className="flex-1">
        <div className="font-semibold">@{user.username}</div>
        <div className="text-xs flex justify-between">
          <span>Points: {user.points}</span>
          <span>Level: {user.level}</span>
          <span>Position: {user.position}</span>
        </div>
      </div>
    </div>
  );
}