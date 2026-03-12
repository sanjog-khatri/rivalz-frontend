"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import QuestFilters from "./QuestFilter";
import QuestFeed from "./QuestFeed";

export default function QuestsLayout() {
  const [selectedCategory, setSelectedCategory] = useState(undefined); 

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Quests</h1>
          <p className="text-sm text-muted-foreground">
            Accept open quests and challenge creators.
          </p>
        </div>

        <Link href="/create">
          <Button>+ Create Quest</Button>
        </Link>
      </div>

      {/* Filters – "All" is default when selectedCategory is undefined */}
      <QuestFilters
        selected={selectedCategory}
        onSelect={(cat) => setSelectedCategory(cat === selectedCategory ? undefined : cat)}
      />

      <div className="mt-8 md:mt-10 lg:mt-12">
        <QuestFeed categoryFilter={selectedCategory} />
      </div>
    </div>
  );
}