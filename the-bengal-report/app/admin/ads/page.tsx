import { prisma } from "@/lib/prisma";
import AdManager from "@/components/admin/AdManager";

export default async function AdminAdsPage() {
  const ads = await prisma.advertisement.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-6">Advertisements</h1>
      <p className="text-sm text-gray-500 mb-6">
        Manage banner, sidebar, in-article and popup ad placements. Paste a Google
        AdSense snippet directly, or use an image + destination link.
      </p>
      <AdManager
        initialAds={ads.map((a) => ({
          ...a,
          createdAt: a.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
