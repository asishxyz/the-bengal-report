"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import RichTextEditor from "./RichTextEditor";
import ImageUploader from "./ImageUploader";
import { createArticle, updateArticle } from "@/actions/news";
import { toSlug } from "@/lib/utils";
import type { ArticleInput } from "@/lib/validations";

type Category = { id: string; name: string };
type Tag = { id: string; name: string };

export default function ArticleForm({
  articleId,
  categories,
  tags,
  initial,
  canPublish,
}: {
  articleId?: string;
  categories: Category[];
  tags: Tag[];
  initial?: Partial<ArticleInput> & { featuredImageUrl?: string | null };
  canPublish: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const [title, setTitle] = useState(initial?.title ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? categories[0]?.id ?? "");
  const [selectedTags, setSelectedTags] = useState<string[]>(initial?.tags ?? []);
  const [status, setStatus] = useState(initial?.status ?? "DRAFT");
  const [isBreaking, setIsBreaking] = useState(initial?.isBreaking ?? false);
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [isSticky, setIsSticky] = useState(initial?.isSticky ?? false);
  const [scheduledAt, setScheduledAt] = useState(initial?.scheduledAt ?? "");
  const [featuredImageId, setFeaturedImageId] = useState(initial?.featuredImageId ?? null);
  const [featuredImageUrl, setFeaturedImageUrl] = useState(initial?.featuredImageUrl ?? null);
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [seoKeywords, setSeoKeywords] = useState(initial?.seoKeywords ?? "");

  function handleSubmit(publishNow?: boolean) {
    setError("");
    const payload: ArticleInput = {
      title,
      excerpt,
      body,
      categoryId,
      tags: selectedTags,
      status: publishNow ? "PUBLISHED" : (status as ArticleInput["status"]),
      isBreaking,
      isFeatured,
      isSticky,
      scheduledAt: scheduledAt || null,
      featuredImageId,
      seoTitle,
      seoDescription,
      seoKeywords,
    };

    startTransition(async () => {
      const result = articleId
        ? await updateArticle(articleId, payload)
        : await createArticle(payload);

      if (!result.success) {
        setError(result.error);
        return;
      }
      router.push("/admin/news");
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Article headline"
            className="w-full text-2xl font-extrabold rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-brand"
          />
          <p className="text-xs text-gray-400 -mt-2 px-1">/news/{toSlug(title || "your-headline")}</p>

          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Short excerpt / dek (shown on cards & SEO fallback)"
            rows={2}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand resize-none"
          />

          <RichTextEditor content={body} onChange={setBody} />

          <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
            <h3 className="font-semibold text-sm">SEO</h3>
            <input
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder="SEO title (max 70 chars)"
              maxLength={70}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <textarea
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              placeholder="Meta description (max 160 chars)"
              maxLength={160}
              rows={2}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand resize-none"
            />
            <input
              value={seoKeywords}
              onChange={(e) => setSeoKeywords(e.target.value)}
              placeholder="Keywords, comma separated"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
            <h3 className="font-semibold text-sm">Publish</h3>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
            >
              <option value="DRAFT">Draft</option>
              <option value="SCHEDULED">Scheduled</option>
              {canPublish && <option value="PUBLISHED">Published</option>}
              <option value="ARCHIVED">Archived</option>
            </select>
            {status === "SCHEDULED" && (
              <input
                type="datetime-local"
                value={scheduledAt ?? ""}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
            )}

            {canPublish && (
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={isBreaking} onChange={(e) => setIsBreaking(e.target.checked)} />
                  Breaking News
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
                  Featured (Homepage Hero)
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={isSticky} onChange={(e) => setIsSticky(e.target.checked)} />
                  Sticky (pin to top of category)
                </label>
              </div>
            )}

            <div className="pt-2 border-t border-gray-100 flex gap-2">
              <button
                onClick={() => handleSubmit(false)}
                disabled={pending}
                className="flex-1 rounded-lg bg-gray-100 hover:bg-gray-200 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
              >
                Save
              </button>
              {canPublish && (
                <button
                  onClick={() => handleSubmit(true)}
                  disabled={pending}
                  className="flex-1 rounded-lg bg-brand text-white hover:bg-brand-600 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  Publish
                </button>
              )}
            </div>
            {error && <p className="text-red-500 text-xs">{error}</p>}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-sm mb-3">Featured Image</h3>
            <ImageUploader
              currentUrl={featuredImageUrl}
              onUploaded={(media) => {
                setFeaturedImageId(media.id);
                setFeaturedImageUrl(media.url);
              }}
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-sm mb-3">Category</h3>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-sm mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => {
                const active = selectedTags.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setSelectedTags((prev) =>
                        active ? prev.filter((id) => id !== t.id) : [...prev, t.id]
                      )
                    }
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                      active ? "bg-brand text-white" : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    #{t.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
