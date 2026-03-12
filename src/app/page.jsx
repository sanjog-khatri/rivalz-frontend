"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Feed from "@/components/home/feed/Feed";
import Suggestions from "@/components/home/suggestion/Suggestions";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/auth");
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) return null;

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto flex w-full max-w-6xl gap-8 px-4 py-6">
        <Feed selectedCategory={selectedCategory} />

        <Suggestions 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>
    </div>
  );
}