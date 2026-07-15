import { prisma } from "@/lib/prisma";
import InfiniteNewsGrid from "@/components/news/InfiniteNewsGrid";

export const metadata = { title: "Latest News" };
export const revalidate = 60;

export default async function LatestPage() {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 12,
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      publishedAt: true,
      readingTimeMin: true,
      category: { select: { name: true, slug: true } },
      featuredImage: { select: { url: true, altText: true } },
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">Latest News</h1>
      <InfiniteNewsGrid initialArticles={articles} endpoint="/api/news/latest" />
    </div>
  );
}
