"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginUserApi } from "@/lib/api/auth";
import { cn } from "@/lib/utils";

export default function Login() {
  const router = useRouter();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Redirect if already logged in → go to battles/home
  useEffect(() => {
    if (localStorage.getItem("token")) {
      router.replace("/auth");  // ← FIXED: go to protected page
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!form.email.trim()) {
      setError("Email is required");
      setLoading(false);
      return;
    }
    if (!form.password) {
      setError("Password is required");
      setLoading(false);
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      const data = await loginUserApi({
        email: form.email.trim(),
        password: form.password,
      });

      if (data?.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data._id);          
        localStorage.setItem("userAvatar", data.avatar || "/avatars/default-1.png");
        localStorage.setItem(
          "user",
          JSON.stringify({
            username: data.username,
            avatar: data.avatar || "/avatars/default-1.png",
            faction: data.faction || null,
          })
        );

        router.push("/battles");
      } else {
        setError(data?.message || "Login failed");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-6 text-center">Login to Rivalz</h2>

      {error && (
        <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/30">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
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
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </>
  );
}