"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { UploadCloud, Loader2 } from "lucide-react";

type Media = { id: string; url: string };

export default function ImageUploader({
  currentUrl,
  onUploaded,
}: {
  currentUrl?: string | null;
  onUploaded: (media: Media) => void;
}) {
  const [preview, setPreview] = useState<string | null>(currentUrl ?? null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      setPreview(data.media.url);
      onUploaded(data.media);
    } catch (e: any) {
      setError(e.message ?? "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  }

  return (
    <div>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-gray-200 rounded-xl aspect-video flex items-center justify-center cursor-pointer hover:border-brand transition-colors overflow-hidden relative bg-gray-50"
      >
        {preview ? (
          <Image src={preview} alt="Featured" fill className="object-cover" />
        ) : uploading ? (
          <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
        ) : (
          <div className="text-center text-gray-400 text-xs">
            <UploadCloud className="w-6 h-6 mx-auto mb-1" />
            Drag & drop or click to upload
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) upload(file);
        }}
      />
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </div>
  );
}
