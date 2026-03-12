import LeaderboardTabs from "./LeaderboardTabs";
import YourRank from "./YourRank";
import FactionLeaderboard from "./FactionLeaderboard";
import LeaderboardFunFacts from "./Funfacts";

export default function LeaderboardSidebar({ onSelectCategory }) {
  return (
    <aside className="sticky top-4 hidden w-90 self-start space-y-6 lg:block">
      <LeaderboardTabs onSelectCategory={onSelectCategory} />
      <YourRank />
      <FactionLeaderboard />
      <LeaderboardFunFacts />
    </aside>
  );
}
