"use client";

import { useState, useEffect } from "react";
import ProfileTabs from "@/components/profile/ProfileTab";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import EditProfileModal from "@/components/profile/EditProfileModal";
import { useUsersApi } from "@/lib/api/leaderboard";

export default function ProfileHeader() {
  const { getLeaderboard, getFactionLeaderboard } = useUsersApi();
  const [user, setUser] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [factions, setFactions] = useState([]);

  // Fetch user and factions
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch logged-in user
        const userData = await getLeaderboard();
        if (userData.success && userData.loggedInUser) {
          setUser(userData.loggedInUser);
        }

        // Fetch all factions from the unified endpoint
        const factionData = await getFactionLeaderboard();
        if (factionData.success) {
          setFactions(factionData.factions || []);
        }
      } catch (err) {
        console.error("Failed to fetch user or factions:", err);
      }
    };

    fetchData();
  }, []); // empty dependency array to fetch only once

  if (!user) return <p>Loading profile...</p>;

  return (
    <>
      <div className="flex flex-col gap-5 px-4 pt-4 pb-6">
        {/* User Stats */}
        <div className="flex items-center justify-between gap-8">
          <Avatar className="w-20 h-20 sm:w-24 sm:h-24 border-2 border-border ring-1 ring-border/50">
            <img src={user.avatar} alt={user.username} className="object-cover" />
          </Avatar>

          <div className="flex-1 flex justify-around text-center">
            <div className="flex flex-col">
              <span className="text-xl font-bold">{user.totalBattles}</span>
              <span className="text-sm text-muted-foreground">posts</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold">{user.wins}</span>
              <span className="text-sm text-muted-foreground">win</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold">{user.losses}</span>
              <span className="text-sm text-muted-foreground">lose</span>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="flex flex-col gap-0.5">
          <h1 className="text-xl font-bold">{user.username}</h1>
          <span className="text-base text-muted-foreground">{user.email}</span>
        </div>

        {user.bio && <p className="text-sm leading-relaxed whitespace-pre-line">{user.bio}</p>}

        {user.faction && (
          <p className="text-sm font-medium text-primary">{user.faction.name}</p>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 mt-2">
          <Button variant="outline" className="flex-1 font-medium" onClick={() => setEditOpen(true)}>Edit profile</Button>
          <Button variant="secondary" className="flex-1 font-medium">Share profile</Button>
          <Button size="icon" variant="outline" className="sm:w-10">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        user={user}
        factions={factions} // pass fetched factions
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onUpdated={(updatedUser) => setUser(prev => ({ ...prev, ...updatedUser }))}
      />
    </>
  );
}