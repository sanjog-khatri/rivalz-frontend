"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCreateChallenge } from "@/lib/api/create";

export default function PublishChallenge({ form }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const createChallenge = useCreateChallenge();

  const handlePublish = async () => {
    // Client validation
    if (!form.title?.trim()) {
      setError("Title is required");
      return;
    }

    if (!form.description?.trim()) {
      setError("Description is required");
      return;
    }

    if (!form.category) {
      setError("Please select a category");
      return;
    }

    if (!form.imageFile) {
      setError("Please upload your main image");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    formData.append("category", form.category);
    formData.append("image", form.imageFile);

    const result = await createChallenge(formData);

    setLoading(false);

    if (result.success) {
      router.push("/battles");
    } else {
      setError(result.message || "Something went wrong");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <div className="rounded-md bg-red-500/10 p-3 text-sm text-red-600 border border-red-200">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          disabled={loading}
          onClick={() => router.back()}
        >
          Cancel
        </Button>

        <Button
          onClick={handlePublish}
          disabled={
            loading ||
            !form.title ||
            !form.description ||
            !form.category ||
            !form.imageFile
          }
        >
          {loading ? "Publishing..." : "Publish Challenge"}
        </Button>
      </div>
    </div>
  );
}