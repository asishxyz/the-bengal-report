import { prisma } from "@/lib/prisma";
import NewsCard from "@/components/news/NewsCard";

export const metadata = { title: "Opinion" };
export const revalidate = 300;

export default async function OpinionPage() {
  const category = await prisma.category.findUnique({ where: { slug: "opinion" } });

  const articles = category
    ? await prisma.article.findMany({
        where: { status: "PUBLISHED", categoryId: category.id },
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
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-1">Opinion</h1>
      <p className="text-gray-500 mb-6">Perspectives and analysis from our columnists and guest writers.</p>
      {articles.length === 0 ? (
        <p className="text-gray-400">No opinion pieces published yet.</p>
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
