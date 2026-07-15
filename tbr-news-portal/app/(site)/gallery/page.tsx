import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Photo Gallery" };
export const revalidate = 300;

export default async function GalleryPage() {
  const media = await prisma.media.findMany({
    where: { galleryOf: { some: { status: "PUBLISHED" } } },
    orderBy: { createdAt: "desc" },
    take: 48,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">Photo Gallery</h1>
      {media.length === 0 ? (
        <p className="text-gray-400">No gallery images published yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {media.map((m) => (
            <div key={m.id} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
              <Image
                src={m.url}
                alt={m.altText ?? "Gallery image"}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
