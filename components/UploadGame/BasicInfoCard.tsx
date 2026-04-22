"use client";
import { Info, X } from "lucide-react";
import { getCategories, getDificult } from "@/lib/api/game";
import type { gameUpload } from "@/lib/type/games";
import { useEffect, useState } from "react";
import type { category, difficulty } from "@/lib/type/games";

interface BasicInfoCardProps {
  formData: gameUpload;
  updateField: <K extends keyof gameUpload>(
    key: K,
    value: gameUpload[K]
  ) => void;
}

function BasicInfoCard({ formData, updateField }: BasicInfoCardProps) {
  const [categories, setCategories] = useState<category[]>([]);
  const [difficulties, setDifficulties] = useState<difficulty[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const cat = await getCategories().getCategories();
      const diff = await getDificult().getDificult();
      setCategories(cat);
      setDifficulties(diff);
    };
    fetchData();
  }, []);

  const handleAddCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = Number(e.target.value);
    if (!selectedId) return;
    if (formData.category_id.includes(selectedId)) return;
    updateField("category_id", [...formData.category_id, selectedId]);
    e.target.value = "";
  };

  const handleRemoveCategory = (id: number) => {
    updateField(
      "category_id",
      formData.category_id.filter((cid) => cid !== id)
    );
  };

  const getCategoryName = (id: number) => {
    return categories.find((c) => c.id === id)?.name ?? `ID: ${id}`;
  };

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
          {/* Kategori - Multi select */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Kategori{" "}
              <span className="text-zinc-600 text-xs">(bisa lebih dari 1)</span>
            </label>
            <select
              onChange={handleAddCategory}
              defaultValue=""
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-lime-400 appearance-none"
            >
              <option value="">Pilih Kategori</option>
              {categories
                .filter((c) => !formData.category_id.includes(c.id))
                .map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
            </select>

            {/* Selected categories chips */}
            {formData.category_id.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.category_id.map((id) => (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1.5 bg-lime-400/10 border border-lime-400/20 text-lime-300 text-xs font-medium px-3 py-1.5 rounded-full"
                  >
                    {getCategoryName(id)}
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(id)}
                      className="hover:text-red-400 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Tingkat Kesulitan - Single select */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">
              Tingkat Kesulitan
            </label>
            <select
              value={formData.difficulty_id ?? ""}
              onChange={(e) =>
                updateField(
                  "difficulty_id",
                  e.target.value ? Number(e.target.value) : null
                )
              }
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-lime-400 appearance-none"
            >
              <option value="">Pilih Tingkat</option>
              {difficulties.map((difficulty) => (
                <option key={difficulty.id} value={difficulty.id}>
                  {difficulty.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BasicInfoCard;