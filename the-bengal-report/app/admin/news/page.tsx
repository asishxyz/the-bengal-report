import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Plus } from "lucide-react";
import NewsRowActions from "@/components/admin/NewsRowActions";

export default async function AdminNewsListPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  const articles = await prisma.article.findMany({
    where: status ? { status: status as any } : {},
    orderBy: { updatedAt: "desc" },
    take: 50,
    include: {
      author: { select: { name: true } },
      category: { select: { name: true } },
    },
  });

  const statusTabs = ["ALL", "PUBLISHED", "DRAFT", "SCHEDULED", "ARCHIVED"];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold">News Management</h1>
        <Link
          href="/admin/news/new"
          className="flex items-center gap-2 bg-brand text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-brand-600 transition-colors"
        >
          <Plus className="w-4 h-4" /> New Article
        </Link>
      </div>

      <div className="flex gap-2 mb-5">
        {statusTabs.map((s) => (
          <Link
            key={s}
            href={s === "ALL" ? "/admin/news" : `/admin/news?status=${s}`}
            className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
              (status ?? "ALL") === s
                ? "bg-ink text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {s}
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="text-left px-5 py-3 font-semibold">Title</th>
              <th className="text-left px-5 py-3 font-semibold hidden sm:table-cell">Category</th>
              <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">Author</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-left px-5 py-3 font-semibold hidden lg:table-cell">Updated</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {articles.map((a) => (
              <tr key={a.id} className="border-t border-gray-100">
                <td className="px-5 py-3 font-medium max-w-xs truncate">
                  <div className="flex items-center gap-2">
                    {a.isBreaking && (
                      <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold">
                        BREAKING
                      </span>
                    )}
                    {a.isFeatured && (
                      <span className="text-[10px] bg-brand/10 text-brand px-1.5 py-0.5 rounded font-bold">
                        FEATURED
                      </span>
                    )}
                    <span className="truncate">{a.title}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-gray-500 hidden sm:table-cell">{a.category.name}</td>
                <td className="px-5 py-3 text-gray-500 hidden md:table-cell">{a.author.name}</td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      a.status === "PUBLISHED"
                        ? "bg-green-100 text-green-700"
                        : a.status === "DRAFT"
                        ? "bg-gray-100 text-gray-600"
                        : a.status === "SCHEDULED"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-500 hidden lg:table-cell">
                  {formatDate(a.updatedAt)}
                </td>
                <td className="px-5 py-3">
                  <NewsRowActions id={a.id} slug={a.slug} />
                </td>
              </tr>
            ))}
            {articles.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-10 text-gray-400">
                  No articles found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
