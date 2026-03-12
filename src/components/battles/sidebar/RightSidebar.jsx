// components/battles/sidebar/RightSidebar.jsx
"use client";

import { useState, useEffect } from "react";
import BattleSummary from "./BattleSummary";
import YourBattles from "./YourBattles";
import SuggestedBattles from "./SuggestedBattles";
import CreateBattleCTA from "./CreateBattleCTA";
import { useBattlesApi } from "@/lib/api/battle";

export default function RightSidebar({ setFilterStatus, activeStatus }) {
  const { getMyBattles } = useBattlesApi();

  const [counts, setCounts] = useState({});
  const [allBattles, setAllBattles] = useState([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    let mounted = true;

    const fetchAll = async () => {
      try {
        setLoading(true); // start loading
        const res = await getMyBattles();

        if (!mounted || !res.success) return;

        setAllBattles(res.data);

        const newCounts = {
          waiting: res.data.waiting?.length || 0,
          draft: res.data.draft?.length || 0,
          ongoing: res.data.ongoing?.length || 0,
          completed: res.data.completed?.length || 0,
          unavailable: res.data.unavailable?.length || 0,
        };

        setCounts(newCounts);
      } catch (err) {
        console.error("Failed to fetch battles:", err);
      } finally {
        if (mounted) {
          setLoading(false); // always stop loading
        }
      }
    };

    fetchAll();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <aside className="sticky top-4 hidden w-90 self-start space-y-6 lg:block">
      {/* BattleSummary – usually fast, no skeleton here for now */}
      <BattleSummary
        summaryData={counts}
        setFilterStatus={setFilterStatus}
        activeStatus={activeStatus}
      />

      {/* YourBattles with loading prop */}
      {/* <YourBattles
        filterStatus={activeStatus}
        allBattles={allBattles}
        isLoading={loading}
      /> */}

      {/* SuggestedBattles with loading prop */}
      <SuggestedBattles isLoading={loading} />

      {/* CTA – static, no loading needed */}
      <CreateBattleCTA />
    </aside>
  );
}