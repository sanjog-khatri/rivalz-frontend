"use client";

import { useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UploadArtwork({ form, setForm }) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert("File size should be under 10MB");
      return;
    }

    setForm({ ...form, imageFile: selectedFile });

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(selectedFile);
  };

  const removeImage = () => {
    setForm({ ...form, imageFile: null });
    setPreview(null);
  };

  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-3 text-sm font-semibold">Your Work</h2>

      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="h-64 w-full object-cover rounded-lg"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2"
            onClick={removeImage}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground hover:bg-accent"
          onClick={() => document.getElementById("fileInput")?.click()}
        >
          <ImagePlus className="mb-2 h-8 w-8" />
          <p className="text-sm">Click to upload or drag & drop</p>
          <p className="text-xs">PNG, JPG up to 10MB</p>
        </div>
      )}

      <input
        id="fileInput"
        type="file"
        className="hidden"
        accept="image/png,image/jpeg"
        onChange={handleFileChange}
      />

      {!preview && (
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() => document.getElementById("fileInput")?.click()}
        >
          Upload Image
        </Button>
      )}
    </div>
  );
}