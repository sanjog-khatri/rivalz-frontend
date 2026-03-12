import CategoryFilter from "./CategoryFilter";
import CreateChallengeCTA from "./CreateChalleng";
import YourBattles from "./YourBattles";
import TrendingCreators from "./TopChallenger";
import ActiveChallenges from "./ActiveChallenges";

export default function Suggestions({ selectedCategory, onCategoryChange }) {
  return (
    <aside className="sticky top-4 hidden w-90 self-start space-y-6 lg:block">
      <ActiveChallenges />
      <CategoryFilter 
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />
      <CreateChallengeCTA />
      <YourBattles />
      <TrendingCreators />
    </aside>
  );
}