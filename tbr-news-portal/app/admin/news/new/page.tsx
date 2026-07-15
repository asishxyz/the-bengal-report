import { prisma } from "@/lib/prisma";
import { auth, hasRole } from "@/auth";
import ArticleForm from "@/components/admin/ArticleForm";

export default async function NewArticlePage() {
  const session = await auth();
  const [categories, tags] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-6">New Article</h1>
      <ArticleForm
        categories={categories}
        tags={tags}
        canPublish={hasRole((session?.user as any)?.role, "EDITOR")}
      />
    </div>
  );
}
