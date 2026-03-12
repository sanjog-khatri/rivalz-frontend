"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useCategoryApi } from "@/lib/api/category";

export default function CategoryFilter({ onCategoryChange, selectedCategory }) {
  const { getCategories } = useCategoryApi();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      const res = await getCategories();
      if (res.success) {
        const formatted = res.categories.map(cat => ({
          name: cat.name,
          image: cat.image || "/icons/default-4.png"
        }));
        setCategories([{ name: "All" }, ...formatted]);
      }
    };
    loadCategories();
  }, []);

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
        Categories
      </h3>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Badge
            key={category.name}
            variant={selectedCategory === category.name ? "default" : "secondary"}
            className={cn(
              "cursor-pointer transition-colors",
              selectedCategory === category.name
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "hover:bg-accent"
            )}
            onClick={() => onCategoryChange(category.name)}
          >
            {category.name}
          </Badge>
        ))}
      </div>
    </div>
  );
}