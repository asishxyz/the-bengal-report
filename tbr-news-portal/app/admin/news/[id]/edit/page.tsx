import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { auth, hasRole } from "@/auth";
import ArticleForm from "@/components/admin/ArticleForm";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  const [article, categories, tags] = await Promise.all([
    prisma.article.findUnique({
      where: { id },
      include: { tags: true, featuredImage: true },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!article) notFound();

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-6">Edit Article</h1>
      <ArticleForm
        articleId={article.id}
        categories={categories}
        tags={tags}
        canPublish={hasRole((session?.user as any)?.role, "EDITOR")}
        initial={{
          title: article.title,
          excerpt: article.excerpt ?? "",
          body: article.body,
          categoryId: article.categoryId,
          tags: article.tags.map((t) => t.tagId),
          status: article.status,
          isBreaking: article.isBreaking,
          isFeatured: article.isFeatured,
          isSticky: article.isSticky,
          scheduledAt: article.scheduledAt?.toISOString().slice(0, 16) ?? "",
          featuredImageId: article.featuredImageId,
          featuredImageUrl: article.featuredImage?.url ?? null,
          seoTitle: article.seoTitle ?? "",
          seoDescription: article.seoDescription ?? "",
          seoKeywords: article.seoKeywords ?? "",
        }}
      />
    </div>
  );
}
