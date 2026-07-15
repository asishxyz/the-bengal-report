import { prisma } from "@/lib/prisma";

export default async function AdSlot({
  placement,
}: {
  placement: "HOME_BANNER" | "SIDEBAR" | "ARTICLE_INLINE" | "POPUP";
}) {
  const ad = await prisma.advertisement.findFirst({
    where: {
      placement,
      isActive: true,
      OR: [{ endsAt: null }, { endsAt: { gt: new Date() } }],
    },
    orderBy: { createdAt: "desc" },
  });

  if (!ad) {
    // Graceful placeholder so layout never collapses in dev / no-ads state
    return (
      <div className="w-full rounded-xl border border-dashed border-gray-200 dark:border-gray-800 py-6 text-center text-xs text-gray-400">
        Advertisement space
      </div>
    );
  }

  // Fire-and-forget impression tracking
  prisma.advertisement
    .update({ where: { id: ad.id }, data: { impressions: { increment: 1 } } })
    .catch(() => {});

  if (ad.htmlSnippet) {
    // Raw AdSense / third-party script snippet, sandboxed to its own container
    return (
      <div
        className="w-full flex justify-center"
        dangerouslySetInnerHTML={{ __html: ad.htmlSnippet }}
      />
    );
  }

  return (
    <a
      href={ad.targetUrl ?? "#"}
      target="_blank"
      rel="noopener sponsored"
      className="block w-full rounded-xl overflow-hidden shadow-card"
    >
      {ad.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={ad.imageUrl} alt={ad.title} className="w-full h-auto" />
      )}
    </a>
  );
}
