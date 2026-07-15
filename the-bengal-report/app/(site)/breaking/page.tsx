import { prisma } from "@/lib/prisma";
import NewsCard from "@/components/news/NewsCard";

export const metadata = { title: "Breaking News" };
export const revalidate = 30;

export default async function BreakingPage() {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED", isBreaking: true },
    orderBy: { publishedAt: "desc" },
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
      <h1 className="text-3xl font-extrabold mb-6 flex items-center gap-3">
        <span className="bg-red-600 text-white text-sm px-3 py-1 rounded-full">LIVE</span>
        Breaking News
      </h1>
      {articles.length === 0 ? (
        <p className="text-gray-400">No breaking news right now.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
