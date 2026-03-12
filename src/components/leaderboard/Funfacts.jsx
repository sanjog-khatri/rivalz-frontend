export default function LeaderboardFunFacts() {
  const stats = [
    { label: "Battles Today", value: "124", icon: "🏆" },
    { label: "Active Creators", value: "2.1k", icon: "👥" },
    { label: "Avg Points / Battle", value: "84", icon: "⚡" },
    { label: "Top Category", value: "Design", icon: "🎨" },
  ];

  return (
    <div className="rounded-lg border bg-white dark:bg-zinc-900 p-4 space-y-4">
      <h3 className="text-sm font-semibold dark:text-white">
        📊 Platform Stats
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-1 rounded-md bg-zinc-50 dark:bg-zinc-800 p-3"
          >
            <span className="text-xs text-muted-foreground">
              {stat.icon} {stat.label}
            </span>
            <span className="text-lg font-semibold dark:text-white">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
