"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useCategoryApi } from "@/lib/api/category";

export default function ChallengeSettings({ form, setForm }) {
  const { getCategories } = useCategoryApi();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      const res = await getCategories();
      if (res.success) {
        const formatted = res.categories.map((cat) => cat.name);
        setCategories(formatted);
      } else {
        // fallback if API fails
        setCategories([
          "Fitness",
          "Coding",
          "Reading",
          "Learning",
          "Creative",
          "Productivity",
          "Other",
        ]);
      }
    };

    loadCategories();
  }, []);

  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-3 text-sm font-semibold">Settings</h2>

      <div>
        <p className="mb-2 text-xs text-muted-foreground">Category</p>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={form.category === cat ? "default" : "secondary"}
              className={cn(
                "cursor-pointer transition-colors select-none",
                form.category === cat &&
                  "bg-primary text-primary-foreground hover:bg-primary/90 border-primary"
              )}
              onClick={() => setForm({ ...form, category: cat })}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}