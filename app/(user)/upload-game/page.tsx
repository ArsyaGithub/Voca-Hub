"use client";

import React, { useState } from "react";
import BasicInfoCard from "@/components/UploadGame/BasicInfoCard";
import MediaUploadCard from "@/components/UploadGame/MediaUploadCard";
import UploadSidebar from "@/components/UploadGame/UploadSideBar";
import { useGamesApi } from "@/lib/api/game";
import type { gameUpload } from "@/lib/type/games";

function UploadGamePage() {
  const { uploadGame } = useGamesApi();

  const [formData, setFormData] = useState<gameUpload>({
    title: "",
    description: "",
    category_id: [],
    difficulty_id: null,
    thumbnail: null,
    file: null,
  });

  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const updateField = <K extends keyof gameUpload>(
    key: K,
    value: gameUpload[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handlePublish = async () => {
    if (!formData.title.trim()) {
      setErrorMessage("Judul game wajib diisi.");
      setUploadStatus("error");
      return;
    }
    if (!formData.description.trim()) {
      setErrorMessage("Deskripsi game wajib diisi.");
      setUploadStatus("error");
      return;
    }
    if (!formData.thumbnail) {
      setErrorMessage("Thumbnail game wajib diupload (rasio 19:6).");
      setUploadStatus("error");
      return;
    }
    if (!formData.file) {
      setErrorMessage("File game (ZIP) wajib diupload.");
      setUploadStatus("error");
      return;
    }
    if (formData.category_id.length === 0) {
      setErrorMessage("Pilih minimal 1 kategori.");
      setUploadStatus("error");
      return;
    }
    if (!formData.difficulty_id) {
      setErrorMessage("Pilih tingkat kesulitan.");
      setUploadStatus("error");
      return;
    }

    setIsUploading(true);
    setUploadStatus("idle");
    setErrorMessage("");

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("file", formData.file);
      data.append("thumbnail", formData.thumbnail);
      data.append("difficulty_id", String(formData.difficulty_id));

      // Append each category_id individually for array support
      formData.category_id.forEach((id) => {
        data.append("category_id", String(id));
      });

      await uploadGame(data);

      setUploadStatus("success");
      // Reset form setelah berhasil
      setFormData({
        title: "",
        description: "",
        category_id: [],
        difficulty_id: null,
        thumbnail: null,
        file: null,
      });
    } catch (err: unknown) {
      setUploadStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message || "Gagal mengupload game. Coba lagi.");
      } else {
        setErrorMessage("Gagal mengupload game. Coba lagi.");
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight">
              Upload <span className="text-lime-400">Game</span>
            </h1>
            <p className="text-zinc-500 max-w-md">
              Bagikan karya kreatifmu dan bantu komunitas belajar dengan cara
              yang menyenangkan.
            </p>
          </div>
        </div>

        {/* Status Feedback */}
        {uploadStatus === "success" && (
          <div className="mb-8 p-4 bg-lime-400/10 border border-lime-400/30 rounded-xl text-lime-400 text-sm font-medium flex items-center gap-2 animate-in fade-in">
            <span className="w-2 h-2 bg-lime-400 rounded-full" />
            Game berhasil diupload! Tim kurator akan mereview dalam 24 jam.
          </div>
        )}
        {uploadStatus === "error" && errorMessage && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm font-medium">
            {errorMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Kolom Kiri — Form */}
          <div className="lg:col-span-2 space-y-6">
            <BasicInfoCard formData={formData} updateField={updateField} />
            <MediaUploadCard
              file={formData.file}
              thumbnail={formData.thumbnail}
              onFileChange={(file) => updateField("file", file)}
              onThumbnailChange={(thumb) => updateField("thumbnail", thumb)}
            />
          </div>

          {/* Kolom Kanan — Sidebar */}
          <UploadSidebar
            onPublish={handlePublish}
            isUploading={isUploading}
            formData={formData}
          />
        </div>
      </div>
    </div>
  );
}

export default UploadGamePage;