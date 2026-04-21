"use client";

import React, { useRef } from "react";
import { Upload, FileArchive, X } from "lucide-react";

interface MediaUploadCardProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

// Komponen upload file game (ZIP)
function MediaUploadCard({ file, onFileChange }: MediaUploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    if (selected) {
      onFileChange(selected);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0] ?? null;
    if (dropped) {
      onFileChange(dropped);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const removeFile = () => {
    onFileChange(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <Upload className="w-5 h-5 text-lime-400" />
        <h2 className="text-xl font-bold">Media & File</h2>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".zip"
        className="hidden"
        onChange={handleFileSelect}
      />

      {!file ? (
        <div
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="border-2 border-dashed border-zinc-800 rounded-2xl p-12 text-center hover:border-lime-400/50 transition-colors cursor-pointer group"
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
  );
}

export default MediaUploadCard;