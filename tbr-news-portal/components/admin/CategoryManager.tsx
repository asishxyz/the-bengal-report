"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { createCategory, updateCategory, deleteCategory, reorderCategory } from "@/actions/categories";

type Cat = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
  articleCount: number;
};

export default function CategoryManager({ initialCategories }: { initialCategories: Cat[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      if (editingId) {
        await updateCategory(editingId, name, description);
      } else {
        await createCategory(name, description);
      }
      setName("");
      setDescription("");
      setEditingId(null);
      router.refresh();
    });
  }

  function startEdit(cat: Cat) {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description ?? "");
  }

  function handleDelete(id: string, count: number) {
    if (count > 0 && !confirm(`This category has ${count} article(s). Delete anyway?`)) return;
    startTransition(async () => {
      await deleteCategory(id);
      router.refresh();
    });
  }

  function move(cat: Cat, dir: -1 | 1) {
    startTransition(async () => {
      await reorderCategory(cat.id, cat.sortOrder + dir);
      router.refresh();
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 h-fit">
        <h3 className="font-semibold text-sm">{editingId ? "Edit Category" : "New Category"}</h3>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Category name"
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          rows={2}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm resize-none"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-brand text-white py-2 text-sm font-semibold flex items-center justify-center gap-1"
          >
            <Plus className="w-4 h-4" /> {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setName("");
                setDescription("");
              }}
              className="rounded-lg bg-gray-100 px-4 text-sm font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {initialCategories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-semibold text-sm">{cat.name}</p>
              <p className="text-xs text-gray-400">
                /{cat.slug} · {cat.articleCount} articles
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => move(cat, -1)} className="p-2 rounded-lg hover:bg-gray-100">
                <ArrowUp className="w-4 h-4" />
              </button>
              <button onClick={() => move(cat, 1)} className="p-2 rounded-lg hover:bg-gray-100">
                <ArrowDown className="w-4 h-4" />
              </button>
              <button onClick={() => startEdit(cat)} className="p-2 rounded-lg hover:bg-gray-100">
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(cat.id, cat.articleCount)}
                className="p-2 rounded-lg hover:bg-red-50 text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
