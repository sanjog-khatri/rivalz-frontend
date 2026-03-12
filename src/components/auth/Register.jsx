"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerUserApi } from "@/lib/api/auth";
import { cn } from "@/lib/utils";

const DEFAULT_AVATARS = [
  "/avatars/default-1.png",
  "/avatars/default-2.png",
  "/avatars/default-3.png",
  "/avatars/default-4.png",
  "/avatars/default-5.png",
  "/avatars/default-6.png",
  "/avatars/default-7.png",
];

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [customFile, setCustomFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem("token")) {
      router.replace("/auth");
    }
  }, [router]);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be under 5MB");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setCustomFile(file);
    setPreview(previewUrl);
    setSelectedAvatar("custom");
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError(null);
  setLoading(true);

  // Basic client-side validation
  if (form.username.trim().length < 3) {
    setError("Username must be at least 3 characters");
    setLoading(false);
    return;
  }
  if (form.password.length < 6) {
    setError("Password must be at least 6 characters");
    setLoading(false);
    return;
  }

  const fd = new FormData();
  fd.append("username", form.username.trim());
  fd.append("email", form.email.trim());
  fd.append("password", form.password);

  // Avatar logic 
  if (customFile) {
    fd.append("avatar", customFile);     
  } else if (selectedAvatar && selectedAvatar !== "custom") {
    fd.append("avatar", selectedAvatar);  
  }

  try {
    const res = await registerUserApi(fd);
    localStorage.setItem("token", res.token);
    localStorage.setItem(
      "user",
      JSON.stringify({
        username: res.username,
        avatar: res.avatar || "/avatars/default-1.png",
      })
    );
    router.push("/battles");
  } catch (err) {
    setError(err.message || "Registration failed. Please try again.");
  } finally {
    setLoading(false);
  }
};

  const isCustomSelected = selectedAvatar === "custom";

  return (
    <>
      <h2 className="text-2xl font-bold mb-6 text-center">Create Your Rivalz Account</h2>

      {error && (
        <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/30">
          {error}
        </div>
      )}

      <div className="mb-8">
        <label className="block text-sm font-medium text-muted-foreground mb-3 text-center">
          Choose your avatar
        </label>

        <div className="grid grid-cols-4 gap-4">
          {DEFAULT_AVATARS.map((src) => {
            const isSelected = selectedAvatar === src;
            return (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setSelectedAvatar(src);
                  setCustomFile(null);
                  setPreview(null);
                }}
                className={cn(
                  "aspect-square rounded-full overflow-hidden border-2 transition-all relative",
                  isSelected
                    ? "border-black ring-2 ring-black/30 shadow-sm scale-[1.04]"
                    : "border-transparent hover:border-muted-foreground/40"
                )}
              >
                <div className="w-full h-full bg-[#f8f9fa] dark:bg-[#1e1e1e] flex items-center justify-center p-1.5">
                  <img
                    src={src}
                    alt="avatar option"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => document.getElementById("avatar-upload")?.click()}
            className={cn(
              "aspect-square rounded-full overflow-hidden border-2 transition-all relative",
              isCustomSelected
                ? "border-black ring-2 ring-black/30 shadow-sm scale-[1.04]"
                : "border-transparent hover:border-muted-foreground/40"
            )}
          >
            <div className="w-full h-full bg-[#f8f9fa] dark:bg-[#1e1e1e] flex items-center justify-center relative p-1.5">
              {isCustomSelected && preview ? (
                <img
                  src={preview}
                  alt="your uploaded avatar"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <>
                  <img
                    src="/avatars/default-8.png"
                    alt="upload placeholder"
                    className="w-full h-full object-cover rounded-full opacity-45"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl font-light text-muted-foreground/70">+</span>
                  </div>
                </>
              )}
            </div>
          </button>

          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
          />
        </div>

        {isCustomSelected && preview && (
          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => {
                setCustomFile(null);
                setPreview(null);
                setSelectedAvatar(null);
              }}
              className="text-sm text-destructive hover:underline"
            >
              Remove uploaded avatar
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          required
          minLength={3}
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          required
          minLength={6}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className={cn(
            "w-full py-3 rounded-xl font-medium transition",
            loading
              ? "bg-primary/70 cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:opacity-90"
          )}
        >
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
    </>
  );
}