"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useCategoryApi } from "@/lib/api/category";

export default function QuestFilters({ selected, onSelect }) {
  const { getCategories } = useCategoryApi();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      const res = await getCategories();

      if (res.success) {
        const formatted = res.categories.map((cat) => ({
          name: cat.name,
          image: cat.image || "/icons/default-4.png", 
        }));

        setCategories([{ name: "All", image: "/icons/default-4.png" }, ...formatted]);
      }
    };

    loadCategories();
  }, []);

  return (
    <aside className="mb-6 lg:mb-0">
      <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
        Categories
      </h3>

      <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
        {categories.map((cat) => {
          const isActive =
            selected === cat.name || (cat.name === "All" && selected === undefined);

          return (
            <button
              key={cat.name}
              onClick={() => onSelect?.(cat.name)}
              className={cn(
                "group flex flex-col items-center gap-1.5 flex-shrink-0 snap-center mt-4 transition-all duration-200 min-w-[72px]",
                isActive ? "scale-105" : "hover:scale-102 active:scale-98 mt-4"
              )}
            >
              <div
                className={cn(
                  "relative h-14 w-14 rounded-full overflow-hidden transition-all duration-250 shadow-sm",
                  isActive
                    ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    : "ring-1 ring-border/40 hover:ring-primary/50 hover:ring-offset-1"
                )}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className={cn(
                    "h-full w-full object-cover transition-transform duration-300",
                    isActive ? "scale-105" : "group-hover:scale-105"
                  )}
                />
              </div>

              <span
                className={cn(
                  "text-xs font-medium text-center leading-tight transition-colors whitespace-nowrap",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground group-hover:text-foreground/90"
                )}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}