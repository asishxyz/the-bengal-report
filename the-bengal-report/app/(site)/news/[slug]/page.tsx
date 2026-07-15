import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import ReadingProgress from "@/components/news/ReadingProgress";
import ShareBar from "@/components/news/ShareBar";
import ViewTracker from "@/components/news/ViewTracker";
import CommentSection from "@/components/news/CommentSection";
import ArticleNav from "@/components/news/ArticleNav";
import AdSlot from "@/components/ads/AdSlot";
import NewsCard from "@/components/news/NewsCard";
import Link from "next/link";

export const revalidate = 120;

async function getArticle(slug: string) {
  return prisma.article.findUnique({
    where: { slug, status: "PUBLISHED" },
    include: {
      author: { select: { name: true, image: true, bio: true } },
      category: true,
      featuredImage: true,
      tags: { include: { tag: true } },
      comments: {
        where: { approved: true, parentId: null },
        include: { user: true, replies: { include: { user: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt || undefined;

  return {
    title,
    description,
    keywords: article.seoKeywords ?? undefined,
    alternates: { canonical: article.canonicalUrl || `/news/${article.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: article.publishedAt?.toISOString(),
      images: article.featuredImage ? [article.featuredImage.url] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: article.featuredImage ? [article.featuredImage.url] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const [related, prev, next] = await Promise.all([
    prisma.article.findMany({
      where: {
        status: "PUBLISHED",
        categoryId: article.categoryId,
        NOT: { id: article.id },
      },
      orderBy: { publishedAt: "desc" },
      take: 3,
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
    }),
    prisma.article.findFirst({
      where: { status: "PUBLISHED", publishedAt: { lt: article.publishedAt ?? new Date() } },
      orderBy: { publishedAt: "desc" },
      select: { slug: true, title: true },
    }),
    prisma.article.findFirst({
      where: { status: "PUBLISHED", publishedAt: { gt: article.publishedAt ?? new Date() } },
      orderBy: { publishedAt: "asc" },
      select: { slug: true, title: true },
    }),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    image: article.featuredImage ? [article.featuredImage.url] : undefined,
    datePublished: article.publishedAt?.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: [{ "@type": "Person", name: article.author.name }],
    publisher: {
      "@type": "Organization",
      name: "The Bengal Report",
      logo: { "@type": "ImageObject", url: "/logo.png" },
    },
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <ReadingProgress />
      <ViewTracker articleId={article.id} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={`/category/${article.category.slug}`}
        className="text-brand font-bold text-xs uppercase tracking-wide"
      >
        {article.category.name}
      </Link>

      <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mt-3">
        {article.title}
      </h1>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mt-4">
        <span>
          By <strong className="text-ink-soft dark:text-gray-200">{article.author.name}</strong>
        </span>
        <span>Published {formatDate(article.publishedAt ?? article.createdAt)}</span>
        {article.updatedAt > (article.publishedAt ?? article.createdAt) && (
          <span>Updated {formatDate(article.updatedAt)}</span>
        )}
        <span>{article.readingTimeMin} min read</span>
      </div>

      {article.featuredImage && (
        <figure className="mt-6">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
            <Image
              src={article.featuredImage.url}
              alt={article.featuredImage.altText ?? article.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          {article.featuredImage.caption && (
            <figcaption className="text-xs text-gray-400 mt-2 text-center">
              {article.featuredImage.caption}
            </figcaption>
          )}
        </figure>
      )}

      <ShareBar title={article.title} />

      <div
        className="prose prose-lg dark:prose-invert max-w-none mt-8"
        dangerouslySetInnerHTML={{ __html: article.body }}
      />

      {article.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-8">
          {article.tags.map(({ tag }) => (
            <Link
              key={tag.id}
              href={`/search?tag=${tag.slug}`}
              className="text-xs font-semibold bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full hover:bg-brand hover:text-white transition-colors"
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      )}

      <div className="my-10">
        <AdSlot placement="ARTICLE_INLINE" />
      </div>

      <ArticleNav prev={prev} next={next} />

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold mb-5">Related News</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((a) => (
              <NewsCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}

      <CommentSection
        articleId={article.id}
        comments={article.comments as any}
      />
    </article>
  );
}
