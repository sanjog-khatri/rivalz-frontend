"use client";

import { useState } from "react";
import ChallengeDetails from "./ChallengeDetails";
import ChallengeSettings from "./ChallengeSettings";
import PublishChallenge from "./Publish";
import UploadArtwork from "./Upload";

export default function CreateChallengeLayout() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    imageUrl: "",
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-semibold">Start a Challenge</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Upload your work and challenge the community to beat it.
      </p>

      <div className="space-y-8">
        <UploadArtwork form={form} setForm={setForm} />
        <ChallengeDetails form={form} setForm={setForm} />
        <ChallengeSettings form={form} setForm={setForm} />
        <PublishChallenge form={form} />
      </div>
    </div>
  );
}