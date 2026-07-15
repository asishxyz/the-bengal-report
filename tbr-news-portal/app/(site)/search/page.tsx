import { prisma } from "@/lib/prisma";
import NewsCard from "@/components/news/NewsCard";
import SearchBox from "@/components/news/SearchBox";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; from?: string; to?: string; tag?: string }>;
}) {
  const params = await searchParams;
  const { q, category, from, to, tag } = params;

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  const results = q || category || from || to || tag
    ? await prisma.article.findMany({
        where: {
          status: "PUBLISHED",
          ...(q
            ? {
                OR: [
                  { title: { contains: q, mode: "insensitive" } },
                  { excerpt: { contains: q, mode: "insensitive" } },
                ],
              }
            : {}),
          ...(category ? { category: { slug: category } } : {}),
          ...(tag ? { tags: { some: { tag: { slug: tag } } } } : {}),
          ...(from || to
            ? {
                publishedAt: {
                  ...(from ? { gte: new Date(from) } : {}),
                  ...(to ? { lte: new Date(to) } : {}),
                },
              }
            : {}),
        },
        orderBy: { publishedAt: "desc" },
        take: 30,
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
      })
    : [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">Search</h1>
      <SearchBox categories={categories} />

      <div className="mt-8">
        {q || category || from || to || tag ? (
          <>
            <p className="text-sm text-gray-500 mb-5">{results.length} result(s) found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {results.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </>
        ) : (
          <p className="text-gray-400 text-sm">Start typing to search across all news.</p>
        )}
      </div>
    </div>
  );
}
