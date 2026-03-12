"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ChallengeDetails({ form, setForm }) {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-3 text-sm font-semibold">Challenge Details</h2>

      <div className="space-y-4">
        <Input
          placeholder="Challenge title (e.g. Draw a better portrait)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <Textarea
          placeholder="Describe what others should improve or compete on..."
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
    </div>
  );
}