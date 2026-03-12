"use client";

import { Clock, Hourglass, AlertCircle, CheckCircle, Edit } from "lucide-react";

const STATUS_MAP = [
  { label: "Ongoing", key: "ongoing", icon: Clock, color: "yellow" },
  { label: "Draft", key: "draft", icon: Edit, color: "gray" },       // ← added draft
  { label: "Waiting", key: "waiting", icon: Hourglass, color: "blue" },
  { label: "Reported", key: "unavailable", icon: AlertCircle, color: "red" },
  { label: "Completed", key: "completed", icon: CheckCircle, color: "green" },
];

export default function BattleSummary({ summaryData = {}, setFilterStatus, activeStatus }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
      <h3 className="mb-4 text-sm font-semibold dark:text-white">Your Battles</h3>
      <div className="flex flex-col gap-4">
        {STATUS_MAP.map((item) => {
          const count = summaryData[item.key] ?? 0;
          const Icon = item.icon;
          const isActive = activeStatus === item.key;

          // Tailwind-friendly color handling
          const bgColor = `bg-${item.color}-100 dark:bg-${item.color}-900/40`;
          const textColor = `text-${item.color}-800 dark:text-${item.color}-300`;

          return (
            <button
              key={item.key}
              onClick={() => setFilterStatus(item.key)}
              className={`flex items-center gap-3 w-full p-2 rounded-lg text-left transition ${
                isActive
                  ? "bg-accent/20 dark:bg-accent/30"
                  : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${bgColor} ${textColor}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 flex justify-between text-sm dark:text-white">
                <span>{item.label}</span>
                <span className="font-semibold">{count}</span>
              </div>
            </button>
          );
        })}

        {/* Clear Filter button */}
        {activeStatus && (
          <button
            onClick={() => setFilterStatus(null)}
            className="mt-2 text-xs text-primary hover:underline"
          >
            Show All Battles
          </button>
        )}
      </div>
    </div>
  );
}