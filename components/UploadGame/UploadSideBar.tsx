"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, Loader2 } from "lucide-react";
import type { gameUpload } from "@/lib/type/games";

const rules = [
  "Game harus sesuai dengan tema VocaHub",
  "Tidak mengandung unsur SARA & Pornografi",
  "Tidak mengandung kekerasan ekstrem",
  "Bebas dari unsur perjudian & penipuan",
  "Menghargai hak kekayaan intelektual",
  "Konten edukatif dan membangun",
];

interface UploadSidebarProps {
  onPublish: () => void;
  isUploading: boolean;
  formData: gameUpload;
}

// Komponen sidebar: ketentuan upload + tombol publish + bantuan
function UploadSidebar({ onPublish, isUploading, formData }: UploadSidebarProps) {
  // Cek apakah form sudah siap untuk di-publish
  const isReady =
    formData.title.trim() !== "" &&
    formData.description.trim() !== "" &&
    formData.file !== null &&
    formData.thumbnail !== null &&
    formData.category_id.length > 0 &&
    formData.difficulty_id !== null;

  return (
    <div className="space-y-6">
      {/* Rules Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sticky top-6">
        <div className="flex items-center gap-2 mb-6">
          <ShieldCheck className="w-5 h-5 text-lime-400" />
          <h2 className="text-xl font-bold">Ketentuan Upload</h2>
        </div>

        <ul className="space-y-4">
          {rules.map((rule, index) => (
            <li
              key={index}
              className="flex gap-3 text-sm text-zinc-400 leading-relaxed"
            >
              <CheckCircle2 className="w-5 h-5 text-lime-400/40 shrink-0 mt-0.5" />
              {rule}
            </li>
          ))}
        </ul>

        {/* Checklist status */}
        <div className="mt-6 pt-4 border-t border-zinc-800 space-y-2">
          <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
            Status Form
          </p>
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${formData.title.trim() ? "bg-lime-400" : "bg-zinc-700"
                }`}
            />
            <span
              className={
                formData.title.trim() ? "text-zinc-300" : "text-zinc-600"
              }
            >
              Judul game
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${formData.description.trim() ? "bg-lime-400" : "bg-zinc-700"
                }`}
            />
            <span
              className={
                formData.description.trim() ? "text-zinc-300" : "text-zinc-600"
              }
            >
              Deskripsi
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${formData.category_id.length > 0 ? "bg-lime-400" : "bg-zinc-700"
                }`}
            />
            <span
              className={
                formData.category_id.length > 0
                  ? "text-zinc-300"
                  : "text-zinc-600"
              }
            >
              Kategori ({formData.category_id.length} dipilih)
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${formData.difficulty_id ? "bg-lime-400" : "bg-zinc-700"
                }`}
            />
            <span
              className={
                formData.difficulty_id ? "text-zinc-300" : "text-zinc-600"
              }
            >
              Tingkat kesulitan
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${formData.thumbnail ? "bg-lime-400" : "bg-zinc-700"
                }`}
            />
            <span
              className={formData.thumbnail ? "text-zinc-300" : "text-zinc-600"}
            >
              Thumbnail (19:6)
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${formData.file ? "bg-lime-400" : "bg-zinc-700"
                }`}
            />
            <span
              className={formData.file ? "text-zinc-300" : "text-zinc-600"}
            >
              File game (ZIP)
            </span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800">
          <button
            onClick={onPublish}
            disabled={isUploading || !isReady}
            className={`w-full font-bold py-4 rounded-xl transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 ${isReady && !isUploading
                ? "bg-lime-400 hover:bg-lime-500 text-zinc-950"
                : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
              }`}
          >
            {isUploading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Mengupload...
              </>
            ) : (
              "Publish Game Sekarang"
            )}
          </button>
          <p className="text-[10px] text-zinc-500 text-center mt-4 uppercase tracking-widest">
            Dengan mengklik tombol, Anda menyetujui kebijakan VocaHub.
          </p>
        </div>
      </div>

      {/* Help Card */}
      <div className="bg-lime-400/5 border border-lime-400/10 rounded-2xl p-6">
        <h3 className="text-lime-400 font-semibold mb-2 flex items-center gap-2">
          <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse"></span>
          Butuh Bantuan?
        </h3>
        <p className="text-zinc-400 text-xs">
          Hubungi tim kurator kami jika kamu kesulitan dalam memformat file game
          kamu.
        </p>
      </div>
    </div>
  );
}

export default UploadSidebar;