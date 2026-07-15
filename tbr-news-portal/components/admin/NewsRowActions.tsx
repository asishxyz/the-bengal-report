"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, ExternalLink } from "lucide-react";
import { deleteArticle } from "@/actions/news";

export default function NewsRowActions({ id, slug }: { id: string; slug: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Delete this article permanently? This cannot be undone.")) return;
    startTransition(async () => {
      await deleteArticle(id);
      router.refresh();
    });
  }

  return (
    <div className="flex items-center gap-1 justify-end">
      <a
        href={`/news/${slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
        aria-label="View live"
      >
        <ExternalLink className="w-4 h-4" />
      </a>
      <Link
        href={`/admin/news/${id}/edit`}
        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
        aria-label="Edit"
      >
        <Pencil className="w-4 h-4" />
      </Link>
      <button
        onClick={handleDelete}
        disabled={pending}
        className="p-2 rounded-lg hover:bg-red-50 text-red-500 disabled:opacity-50"
        aria-label="Delete"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
