"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function CreateBattleCTA() {
  const router = useRouter();

  const handleCreate = () => {
    router.push("/create");
  };

  return (
    <div className="rounded-xl border bg-card p-4">
      <h4 className="mb-1 text-sm font-semibold">Start a Battle</h4>
      <p className="mb-3 text-xs text-muted-foreground">
        Upload your work and see who can beat it.
      </p>
      <Button className="w-full" onClick={handleCreate}>
        + Create Battle
      </Button>
    </div>
  );
}