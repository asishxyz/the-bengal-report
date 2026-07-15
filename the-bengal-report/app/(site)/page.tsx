import { prisma } from "@/lib/prisma";
import HeroSection from "@/components/news/HeroSection";
import NewsCard from "@/components/news/NewsCard";
import CategoryBlock from "@/components/news/CategoryBlock";
import AdSlot from "@/components/ads/AdSlot";
import NewsletterSignup from "@/components/news/NewsletterSignup";

export const revalidate = 60; // ISR: refresh homepage every 60s

const articleSelect = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  publishedAt: true,
  readingTimeMin: true,
  views: true,
  category: { select: { name: true, slug: true } },
  featuredImage: { select: { url: true, altText: true } },
} as const;

export default async function HomePage() {
  const [featured, latest, trending, mostRead, categories] = await Promise.all([
    prisma.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
      take: 5,
      select: articleSelect,
    }),
    prisma.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: 8,
      select: articleSelect,
    }),
    prisma.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { views: "desc" },
      take: 6,
      select: articleSelect,
    }),
    prisma.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { views: "desc" },
      take: 5,
      select: articleSelect,
    }),
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      take: 4,
    }),
  ]);

  const [lead, ...secondary] = featured;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-14">
      {lead && <HeroSection lead={lead} secondary={secondary} />}

      <AdSlot placement="HOME_BANNER" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <section className="lg:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-extrabold">Latest News</h2>
            <a href="/latest" className="text-sm font-semibold text-brand hover:underline">
              View all →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {latest.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </section>

        <aside className="space-y-8">
          <div>
            <h3 className="text-lg font-extrabold mb-4 border-b-2 border-brand pb-2 inline-block">
              Trending Now
            </h3>
            <div className="space-y-4 mt-2">
              {trending.map((a, i) => (
                <div key={a.id} className="flex gap-3">
                  <span className="text-2xl font-black text-gray-200 dark:text-gray-700 leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <NewsCard article={a} variant="compact" />
                </div>
              ))}
            </div>
          </div>

          <AdSlot placement="SIDEBAR" />

          <div>
            <h3 className="text-lg font-extrabold mb-4 border-b-2 border-brand pb-2 inline-block">
              Most Read
            </h3>
            <div className="space-y-4 mt-2">
              {mostRead.map((a) => (
                <NewsCard key={a.id} article={a} variant="compact" />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {categories.map((cat) => (
        <CategoryBlock key={cat.id} categorySlug={cat.slug} categoryName={cat.name} />
      ))}

      <NewsletterSignup />
    </div>
  );
}
