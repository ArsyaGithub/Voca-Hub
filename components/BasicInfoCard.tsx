"use client";

import React from "react";
import { Info } from "lucide-react";
import type { GameFormData } from "@/app/(user)/upload-game/page";

interface BasicInfoCardProps {
  formData: GameFormData;
  updateField: <K extends keyof GameFormData>(
    key: K,
    value: GameFormData[K]
  ) => void;
}

// Komponen form informasi dasar game
function BasicInfoCard({ formData, updateField }: BasicInfoCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <Info className="w-5 h-5 text-lime-400" />
        <h2 className="text-xl font-bold">Informasi Dasar</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Judul Game
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-400/20 focus:border-lime-400 transition-all"
            placeholder="Contoh: Tebak Kata VocaHub"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Deskripsi Game
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-400/20 focus:border-lime-400 transition-all resize-none"
            rows={4}
            placeholder="Jelaskan cara bermain dan tujuan edukasi game kamu..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Kategori
            </label>
            <select
              value={formData.category}
              onChange={(e) => updateField("category", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-lime-400 appearance-none"
            >
              <option value="">Pilih Kategori</option>
              <option value="tebak-kata">Tebak Kata</option>
              <option value="isi-titik">Isi Titik-Titik</option>
              <option value="pilihan-ganda">Pilihan Ganda</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Tingkat Kesulitan
            </label>
            <select
              value={formData.difficulty}
              onChange={(e) => updateField("difficulty", e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-lime-400 appearance-none"
            >
              <option value="">Pilih Tingkat</option>
              <option value="mudah">Mudah</option>
              <option value="sedang">Sedang</option>
              <option value="sulit">Sulit</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BasicInfoCard;