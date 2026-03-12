import { Avatar } from "@/components/ui/avatar";

const users = [
  { id: 1, name: "Alice", points: 50, category: "Art" },
  { id: 2, name: "Bob", points: 45, category: "Photography" },
  { id: 3, name: "Charlie", points: 42, category: "Art" },
  { id: 4, name: "Diana", points: 38, category: "Design" },
];

export default function UserLeaderboard({ category }) {
  const filtered = category ? users.filter(u => u.category === category) : users;

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
      <h3 className="mb-4 text-sm font-semibold dark:text-white">
        User Leaderboard {category ? `- ${category}` : ""}
      </h3>
      <div className="flex flex-col gap-3">
        {filtered.map((user, idx) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <div className="flex items-center gap-3">
              <span className="font-semibold dark:text-white">{idx + 1}.</span>
              <Avatar className="w-8 h-8">
                <span>{user.name[0]}</span>
              </Avatar>
              <span className="font-medium dark:text-white">{user.name}</span>
            </div>
            <span className="text-sm font-semibold dark:text-white">{user.points} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}
