"use client";

import { useState, useEffect } from "react";
import { updateUserProfileApi } from "@/lib/api/auth";
import { useAuthFetch } from "@/lib/config";
import { cn } from "@/lib/utils";

export default function EditProfileModal({ user, factions = [], open, onClose, onUpdated }) {
  const authFetch = useAuthFetch();

  const [form, setForm] = useState({
    username: "",
    bio: "",
    faction: "",
  });

  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [customFile, setCustomFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize form when modal opens or user changes
  useEffect(() => {
    if (open && user) {
      setForm({
        username: user.username || "",
        bio: user.bio || "",
        faction: user.faction?.id || user.faction?._id || "", // support both id and _id
      });
      setSelectedAvatar(user.avatar || null);
      setCustomFile(null);
      setPreview(null);
      setError(null);
    }
  }, [open, user]);

  if (!open) return null;

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomFile(file);
    setPreview(URL.createObjectURL(file));
    setSelectedAvatar("custom");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("username", form.username);
      fd.append("bio", form.bio);
      fd.append("factionId", form.faction);

      if (customFile) fd.append("avatar", customFile);
      else if (selectedAvatar && selectedAvatar !== "custom") fd.append("avatar", selectedAvatar);

      const res = await updateUserProfileApi(authFetch, fd);

      if (res?.success) {
        onUpdated(res.user);
        onClose();
      } else {
        setError(res?.message || "Update failed");
      }
    } catch (err) {
      setError(err.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const isCustomSelected = selectedAvatar === "custom";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-background border rounded-2xl p-6 w-[420px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-6 text-center">Edit Profile</h2>

        {error && (
          <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/30">
            {error}
          </div>
        )}

        {/* Avatar Picker */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-muted-foreground mb-3 text-center">
            Choose avatar
          </label>

          <div className="grid grid-cols-4 gap-3">
            {[
              "/avatars/default-1.png",
              "/avatars/default-2.png",
              "/avatars/default-3.png",
              "/avatars/default-4.png",
              "/avatars/default-5.png",
              "/avatars/default-6.png",
              "/avatars/default-7.png",
            ].map((src, idx) => {
              const isSelected = selectedAvatar === src;
              return (
                <button
                  key={src + idx} // ensure unique key
                  type="button"
                  onClick={() => {
                    setSelectedAvatar(src);
                    setCustomFile(null);
                    setPreview(null);
                  }}
                  className={cn(
                    "aspect-square rounded-full overflow-hidden border-2 transition-all",
                    isSelected ? "border-black ring-2 ring-black/30 scale-[1.04]" : "border-transparent hover:border-muted-foreground/40"
                  )}
                >
                  <img src={src} className="w-full h-full object-cover" />
                </button>
              );
            })}

            {/* Custom upload */}
            <button
              type="button"
              onClick={() => document.getElementById("avatar-upload")?.click()}
              className="aspect-square rounded-full border flex items-center justify-center"
            >
              {isCustomSelected && preview ? (
                <img src={preview} className="w-full h-full object-cover rounded-full" />
              ) : (
                <span className="text-3xl">+</span>
              )}
            </button>

            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            className="w-full p-3 rounded-xl border bg-background"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

          <textarea
            placeholder="Bio (optional)"
            rows={3}
            maxLength={160}
            value={form.bio}
            className="w-full p-3 rounded-xl border bg-background resize-none"
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
          <div className="text-xs text-muted-foreground text-right">{form.bio.length}/160</div>

          {/* Faction Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Choose your faction
            </label>
            <div className="grid grid-cols-3 gap-3">
              {factions.map((f, idx) => {
                const isSelected = form.faction === (f._id || f.id);
                return (
                  <button
                    key={(f._id || f.id) + idx} // unique key
                    type="button"
                    onClick={() => setForm({ ...form, faction: f._id || f.id })}
                    className={cn(
                      "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all",
                      isSelected
                        ? "border-primary bg-primary/10 shadow-lg scale-105"
                        : "border-gray-300 hover:border-primary hover:bg-primary/5"
                    )}
                  >
                    {f.emblem ? (
                      <img src={f.emblem} alt={f.name} className="w-10 h-10 mb-1" />
                    ) : (
                      <div className="w-10 h-10 mb-1 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold">
                        {f.name.charAt(0)}
                      </div>
                    )}
                    <span className="text-sm font-medium">{f.name}</span>
                  </button>
                );
              })}

              {/* Option for no faction */}
              <button
                type="button"
                onClick={() => setForm({ ...form, faction: "" })}
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-2xl border transition-all",
                  form.faction === "" ? "border-red-500 bg-red-50 shadow-lg scale-105" : "border-gray-300 hover:border-red-500 hover:bg-red-50"
                )}
              >
                <span className="text-sm font-medium">No Faction</span>
              </button>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border rounded-xl py-2">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-1 bg-primary text-primary-foreground rounded-xl py-2">
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}