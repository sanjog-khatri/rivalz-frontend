"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { ImagePlus, X, Loader2, Upload } from "lucide-react";
import { useBattlesApi } from "@/lib/api/battle";

export default function DraftUploadModal({ battle, onUploaded }) {
  const { uploadBattleWork } = useBattlesApi();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const MAX_SIZE = 10 * 1024 * 1024; // 10MB

  const handleFile = (selectedFile) => {
    setError("");

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select an image file (PNG, JPG, etc.)");
      return;
    }

    if (selectedFile.size > MAX_SIZE) {
      setError("File size should be under 10MB");
      return;
    }

    setFile(selectedFile);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(selectedFile);
  };

  const handleFileChange = (e) => {
    handleFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const removeImage = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      await uploadBattleWork(battle.challengeId, battle._id, file);
      onUploaded?.();
      // Reset everything
      setFile(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err);
      setError("Upload failed: " + (err.message || "Unknown error"));
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Upload Proof
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload Your Draft</DialogTitle>
        </DialogHeader>

        <div className="mt-2 space-y-4">
          {preview ? (
            <div className="relative rounded-lg overflow-hidden border">
              <img
                src={preview}
                alt="Preview"
                className="h-64 w-full object-cover"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8"
                onClick={removeImage}
                disabled={uploading}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div
              className={`
                flex h-64 cursor-pointer flex-col items-center justify-center 
                rounded-lg border-2 border-dashed text-muted-foreground 
                transition-colors hover:bg-accent/50
                ${uploading ? "opacity-60 pointer-events-none" : ""}
              `}
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <ImagePlus className="mb-3 h-10 w-10 opacity-70" />
              <p className="text-sm font-medium">Click to upload or drag & drop</p>
              <p className="mt-1 text-xs text-muted-foreground">
                PNG, JPG • max 10MB
              </p>
            </div>
          )}

          <input
            ref={fileInputRef}
            id="fileInput"
            type="file"
            accept="image/png,image/jpeg,image/gif"
            className="hidden"
            onChange={handleFileChange}
            disabled={uploading}
          />

          {error && <p className="text-sm text-destructive">{error}</p>}

          {!preview && (
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              Choose Image
            </Button>
          )}
        </div>

        <DialogFooter className="mt-6 flex justify-between gap-3 sm:justify-end">
          <DialogClose asChild>
            <Button variant="outline" disabled={uploading}>
              Cancel
            </Button>
          </DialogClose>

          <Button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="min-w-32"
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading…
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}