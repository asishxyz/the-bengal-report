import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const items = await prisma.article.findMany({
    where: { isBreaking: true, status: "PUBLISHED" },
    select: { id: true, slug: true, title: true },
    orderBy: { publishedAt: "desc" },
    take: 8,
  });
  return NextResponse.json({ items });
}
