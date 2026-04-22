"use client";

import React, { useRef, useState } from "react";
import { Upload, FileArchive, ImagePlus, X } from "lucide-react";
import Image from "next/image";

interface MediaUploadCardProps {
  file: File | null;
  thumbnail: File | null;
  onFileChange: (file: File | null) => void;
  onThumbnailChange: (file: File | null) => void;
}

// Komponen upload file game (ZIP) + Thumbnail
function MediaUploadCard({
  file,
  thumbnail,
  onFileChange,
  onThumbnailChange,
}: MediaUploadCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const [thumbPreview, setThumbPreview] = useState<string | null>(null);
  const [thumbError, setThumbError] = useState<string>("");

  // === Thumbnail handlers ===
  const handleThumbClick = () => {
    thumbInputRef.current?.click();
  };

  const validateAspectRatio = (
    file: File
  ): Promise<{ valid: boolean; width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new window.Image();
      img.onload = () => {
        const ratio = img.width / img.height;
        // 19:6 = 3.1667, allow small tolerance
        const target = 19 / 6;
        const valid = Math.abs(ratio - target) < 0.15;
        resolve({ valid, width: img.width, height: img.height });
      };
      img.onerror = () => resolve({ valid: false, width: 0, height: 0 });
      img.src = URL.createObjectURL(file);
    });
  };

  const handleThumbSelect = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selected = e.target.files?.[0] ?? null;
    if (!selected) return;

    // Validate image type
    if (!selected.type.startsWith("image/")) {
      setThumbError("File harus berupa gambar (JPG, PNG, WebP).");
      return;
    }

    // Validate aspect ratio
    const { valid, width, height } = await validateAspectRatio(selected);
    if (!valid) {
      setThumbError(
        `Ratio harus 19:6. Gambar kamu ${width}×${height} (ratio ${(width / height).toFixed(2)}). Gunakan ukuran seperti 1900×600, 950×300, dll.`
      );
      return;
    }

    setThumbError("");
    setThumbPreview(URL.createObjectURL(selected));
    onThumbnailChange(selected);
  };

  const handleThumbDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0] ?? null;
    if (!dropped || !dropped.type.startsWith("image/")) {
      setThumbError("File harus berupa gambar.");
      return;
    }

    const { valid, width, height } = await validateAspectRatio(dropped);
    if (!valid) {
      setThumbError(
        `Ratio harus 19:6. Gambar kamu ${width}×${height} (ratio ${(width / height).toFixed(2)}).`
      );
      return;
    }

    setThumbError("");
    setThumbPreview(URL.createObjectURL(dropped));
    onThumbnailChange(dropped);
  };

  const removeThumb = () => {
    onThumbnailChange(null);
    setThumbPreview(null);
    setThumbError("");
    if (thumbInputRef.current) thumbInputRef.current.value = "";
  };

  // === Game file handlers ===
  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    if (selected) onFileChange(selected);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0] ?? null;
    if (dropped) onFileChange(dropped);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const removeFile = () => {
    onFileChange(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8">
      <div className="flex items-center gap-2 mb-2">
        <Upload className="w-5 h-5 text-lime-400" />
        <h2 className="text-xl font-bold">Media & File</h2>
      </div>

      {/* === Thumbnail Upload === */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ImagePlus className="w-4 h-4 text-lime-400" />
          <h3 className="text-sm font-semibold text-zinc-300">
            Thumbnail Game{" "}
            <span className="text-red-400 text-xs">* wajib</span>
          </h3>
        </div>
        <p className="text-xs text-zinc-500 mb-3">
          Ukuran wajib{" "}
          <span className="text-lime-400 font-semibold">rasio 19:6</span>{" "}
          (contoh: 1900×600, 950×300). Format: JPG, PNG, WebP.
        </p>

        <input
          ref={thumbInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleThumbSelect}
        />

        {thumbError && (
          <div className="mb-3 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
            {thumbError}
          </div>
        )}

        {!thumbnail ? (
          <div
            onClick={handleThumbClick}
            onDrop={handleThumbDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-zinc-800 rounded-2xl p-8 text-center hover:border-lime-400/50 transition-colors cursor-pointer group"
          >
            {/* 19:6 ratio preview box */}
            <div className="w-full max-w-md mx-auto aspect-[19/6] bg-zinc-800/50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-zinc-800 transition-colors">
              <ImagePlus className="w-8 h-8 text-zinc-600 group-hover:text-lime-400/60 transition-colors" />
            </div>
            <p className="text-zinc-300 font-medium text-sm">
              Klik atau drag gambar thumbnail
            </p>
            <p className="text-zinc-500 text-xs mt-1">
              Rasio 19:6 • JPG, PNG, WebP
            </p>
          </div>
        ) : (
          <div className="relative rounded-2xl overflow-hidden border border-lime-400/30 bg-lime-400/5">
            <div className="w-full aspect-[19/6] relative">
              {thumbPreview && (
                <Image
                  src={thumbPreview}
                  alt="Thumbnail preview"
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-zinc-100 font-medium text-sm truncate">
                  {thumbnail.name}
                </p>
                <p className="text-zinc-500 text-xs mt-0.5">
                  {formatSize(thumbnail.size)}
                </p>
              </div>
              <button
                onClick={removeThumb}
                className="text-zinc-500 hover:text-red-400 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* === Divider === */}
      <div className="border-t border-zinc-800" />

      {/* === Game File (ZIP) Upload === */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <FileArchive className="w-4 h-4 text-lime-400" />
          <h3 className="text-sm font-semibold text-zinc-300">
            File Game (ZIP){" "}
            <span className="text-red-400 text-xs">* wajib</span>
          </h3>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".zip"
          className="hidden"
          onChange={handleFileSelect}
        />

        {!file ? (
          <div
            onClick={handleFileClick}
            onDrop={handleFileDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-zinc-800 rounded-2xl p-10 text-center hover:border-lime-400/50 transition-colors cursor-pointer group"
          >
            <div className="bg-zinc-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-zinc-400" />
            </div>
            <p className="text-zinc-300 font-medium">
              Klik atau drag file untuk upload game
            </p>
            <p className="text-zinc-500 text-sm mt-1">Gunakan Format ZIP</p>
          </div>
        ) : (
          <div className="border border-lime-400/30 bg-lime-400/5 rounded-2xl p-6 flex items-center gap-4">
            <div className="bg-lime-400/10 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
              <FileArchive className="w-6 h-6 text-lime-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-zinc-100 font-medium truncate">{file.name}</p>
              <p className="text-zinc-500 text-xs mt-0.5">
                {formatSize(file.size)}
              </p>
            </div>
            <button
              onClick={removeFile}
              className="text-zinc-500 hover:text-red-400 transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MediaUploadCard;