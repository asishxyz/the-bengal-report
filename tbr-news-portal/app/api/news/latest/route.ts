import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const page = Number(req.nextUrl.searchParams.get("page") ?? "1");
  const perPage = 12;

  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    skip: (page - 1) * perPage,
    take: perPage,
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

  return NextResponse.json({ articles, hasMore: articles.length === perPage });
}
