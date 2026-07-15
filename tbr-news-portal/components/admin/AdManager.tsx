"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createAd, toggleAdActive, deleteAd } from "@/actions/ads";

type Ad = {
  id: string;
  title: string;
  placement: string;
  imageUrl: string | null;
  targetUrl: string | null;
  htmlSnippet: string | null;
  isActive: boolean;
  impressions: number;
  clicks: number;
};

const PLACEMENTS = ["HOME_BANNER", "SIDEBAR", "ARTICLE_INLINE", "POPUP"];

export default function AdManager({ initialAds }: { initialAds: Ad[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [placement, setPlacement] = useState("HOME_BANNER");
  const [imageUrl, setImageUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [htmlSnippet, setHtmlSnippet] = useState("");
  const [, startTransition] = useTransition();

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await createAd({
        title,
        placement: placement as any,
        imageUrl: imageUrl || undefined,
        targetUrl: targetUrl || undefined,
        htmlSnippet: htmlSnippet || undefined,
      });
      setTitle("");
      setImageUrl("");
      setTargetUrl("");
      setHtmlSnippet("");
      router.refresh();
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form onSubmit={handleCreate} className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 h-fit">
        <h3 className="font-semibold text-sm">New Ad</h3>
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Internal title" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
        <select value={placement} onChange={(e) => setPlacement(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
          {PLACEMENTS.map((p) => (
            <option key={p} value={p}>{p.replace("_", " ")}</option>
          ))}
        </select>
        <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Image URL (optional)" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
        <input value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} placeholder="Destination link" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
        <textarea value={htmlSnippet} onChange={(e) => setHtmlSnippet(e.target.value)} placeholder="Or paste AdSense/HTML snippet" rows={3} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm resize-none" />
        <button type="submit" className="w-full rounded-lg bg-brand text-white py-2 text-sm font-semibold">
          Create Ad
        </button>
      </form>

      <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {initialAds.map((ad) => (
          <div key={ad.id} className="flex items-center justify-between p-4 gap-3">
            <div>
              <p className="font-semibold text-sm">{ad.title}</p>
              <p className="text-xs text-gray-400">
                {ad.placement.replace("_", " ")} · {ad.impressions} impressions · {ad.clicks} clicks
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => startTransition(async () => { await toggleAdActive(ad.id); router.refresh(); })}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full ${ad.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}
              >
                {ad.isActive ? "Active" : "Paused"}
              </button>
              <button
                onClick={() => startTransition(async () => { await deleteAd(ad.id); router.refresh(); })}
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-red-50 text-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {initialAds.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-8">No ads created yet.</p>
        )}
      </div>
    </div>
  );
}
