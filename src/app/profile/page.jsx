"use client";

import { useState, useEffect } from "react";
import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileTabs from "@/components/profile/ProfileTab";
import ProfileBattlesGrid from "@/components/profile/ProfileBattlesGrid";
import ProfileWinsGrid from "@/components/profile/ProfileWinsGrid";
import ProfileCollections from "@/components/profile/ProfileCollections";
import { useUsersApi } from "@/lib/api/leaderboard";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("battles");
  const [user, setUser] = useState(null);
  const { getLeaderboard } = useUsersApi();

  useEffect(() => {
    const fetchUser = async () => {
      try { 
        const result = await getLeaderboard();
        if (result.success && result.loggedInUser) {
          setUser(result.loggedInUser);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser(); 
  }, []); 

  if (!user) return <p>Loading profile...</p>;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-5xl px-4 py-6 space-y-6">
        <ProfileHeader user={user} />
        <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />

        {/* Content */}
        {activeTab === "battles" && <ProfileBattlesGrid token={user.token} />}
        {activeTab === "wins" && (
          <ProfileWinsGrid token={user.token} userId={user._id} />
        )}
        {activeTab === "collections" && <ProfileCollections />}
      </div>
    </div>
  );
}