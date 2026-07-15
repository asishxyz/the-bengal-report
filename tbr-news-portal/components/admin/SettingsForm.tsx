"use client";

import { useState, useTransition } from "react";
import { updateSettings } from "@/actions/settings";

type SettingsData = {
  siteName: string;
  tagline: string;
  contactEmail?: string | null;
  contactPhone?: string | null;
  address?: string | null;
  facebookUrl?: string | null;
  twitterUrl?: string | null;
  youtubeUrl?: string | null;
  instagramUrl?: string | null;
  footerText?: string | null;
  gaMeasurementId?: string | null;
  adsenseClientId?: string | null;
} | null;

export default function SettingsForm({ initial }: { initial: SettingsData }) {
  const [form, setForm] = useState({
    siteName: initial?.siteName ?? "The Bengal Report",
    tagline: initial?.tagline ?? "Truth. Perspective. Impact.",
    contactEmail: initial?.contactEmail ?? "",
    contactPhone: initial?.contactPhone ?? "",
    address: initial?.address ?? "",
    facebookUrl: initial?.facebookUrl ?? "",
    twitterUrl: initial?.twitterUrl ?? "",
    youtubeUrl: initial?.youtubeUrl ?? "",
    instagramUrl: initial?.instagramUrl ?? "",
    footerText: initial?.footerText ?? "",
    gaMeasurementId: initial?.gaMeasurementId ?? "",
    adsenseClientId: initial?.adsenseClientId ?? "",
  });
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await updateSettings(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  }

  const Field = ({ label, k }: { label: string; k: keyof typeof form }) => (
    <div>
      <label className="text-xs font-semibold text-gray-500">{label}</label>
      <input
        value={form[k]}
        onChange={(e) => set(k, e.target.value)}
        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm mt-1"
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
        <h3 className="font-semibold text-sm mb-1">Identity</h3>
        <Field label="Site Name" k="siteName" />
        <Field label="Tagline" k="tagline" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
        <h3 className="font-semibold text-sm mb-1">Contact</h3>
        <Field label="Contact Email" k="contactEmail" />
        <Field label="Contact Phone" k="contactPhone" />
        <Field label="Address" k="address" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
        <h3 className="font-semibold text-sm mb-1">Social Links</h3>
        <Field label="Facebook URL" k="facebookUrl" />
        <Field label="Twitter / X URL" k="twitterUrl" />
        <Field label="YouTube URL" k="youtubeUrl" />
        <Field label="Instagram URL" k="instagramUrl" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
        <h3 className="font-semibold text-sm mb-1">Footer & Analytics</h3>
        <Field label="Footer Text" k="footerText" />
        <Field label="Google Analytics Measurement ID" k="gaMeasurementId" />
        <Field label="Google AdSense Client ID" k="adsenseClientId" />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-brand text-white px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
        >
          Save Settings
        </button>
        {saved && <span className="text-sm text-green-600">Saved!</span>}
      </div>
    </form>
  );
}
