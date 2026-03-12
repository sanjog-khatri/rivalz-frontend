import { cn } from "@/lib/utils";

const tabs = [
  { id: "battles", label: "Battles" },
  { id: "wins", label: "Wins" },
  { id: "collections", label: "Collections" },
];

export default function ProfileTabs({ activeTab, onChange }) {
  return (
    <div className="border-b flex justify-center gap-8">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            "pb-3 text-sm font-medium transition",
            activeTab === tab.id
              ? "border-b-2 border-black dark:border-white text-black dark:text-white"
              : "text-muted-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
